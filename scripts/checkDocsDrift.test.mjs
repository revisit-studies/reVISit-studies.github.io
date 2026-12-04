import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { findDocsDrift } from './checkDocsDrift.mjs';

async function createSite(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'revisit-drift-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
  const write = async (file, content) => {
    await mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await writeFile(path.join(root, file), content);
  };
  const commit = message => {
    git('add', '--all');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '--quiet', '--allow-empty', '-m', message);
    return git('rev-parse', 'HEAD');
  };
  for (const tree of ['current', 'next']) {
    await write(`docs/${tree}/guide.md`, '# Guide\n\nShared intro.\n\nShared setup.\n');
    await write(`docs/${tree}/typedoc/index.md`, `# ${tree} reference\n`);
  }
  await write('docs/next/upcoming.md', '# Guide\n\nShared intro.\n\nUnreleased feature.\n\nShared setup.\n');
  await write('docs/current/upcoming.md', '# Guide\n\nShared intro.\n\nShared setup.\n');
  git('init', '--quiet');
  return { root, write, commit, base: commit('Base docs') };
}

test('passes when a current change is applied to next', async t => {
  const { root, write, commit, base } = await createSite(t);
  await write('docs/current/guide.md', '# Guide\n\nShared intro.\n\nFixed setup.\n');
  await write('docs/next/guide.md', '# Guide\n\nShared intro.\n\nFixed setup.\n');
  await write('docs/current/new-page.md', '# New\n');
  await write('docs/next/new-page.md', '# New\n');
  commit('Fix both');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('passes when next already differs but contains the same change', async t => {
  const { root, write, commit, base } = await createSite(t);
  await write('docs/current/upcoming.md', '# Guide\n\nShared intro.\n\nFixed setup.\n');
  await write('docs/next/upcoming.md', '# Guide\n\nShared intro.\n\nUnreleased feature.\n\nFixed setup.\n');
  commit('Fix both with unreleased content in next');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('reports current changes, additions, and deletions missing from next', async t => {
  const { root, write, commit, base } = await createSite(t);
  await write('docs/current/guide.md', '# Guide\n\nShared intro.\n\nFixed setup.\n');
  await write('docs/current/new-page.md', '# New\n');
  await rm(path.join(root, 'docs/current/upcoming.md'));
  commit('Fix current only');
  assert.deepEqual((await findDocsDrift(root, base)).sort(), ['guide.md', 'new-page.md', 'upcoming.md']);
});

test('ignores generated references and checks head rather than the working tree', async t => {
  const { root, write, commit, base } = await createSite(t);
  await write('docs/current/typedoc/index.md', '# Release reference\n');
  commit('Regenerate current references');
  assert.deepEqual(await findDocsDrift(root, base), []);
  await write('docs/current/guide.md', '# Guide\n\nShared intro.\n\nFixed setup.\n');
  const head = commit('Fix current only');
  await write('docs/next/guide.md', '# Guide\n\nShared intro.\n\nFixed setup.\n');
  assert.deepEqual(await findDocsDrift(root, base, head), ['guide.md']);
});

const schema = ref => `https://raw.githubusercontent.com/revisit-studies/study/${ref}/src/parser/GlobalConfigSchema.json`;

test('ignores a schema-ref-only edit even when Next removed the example', async t => {
  const { root, write, commit } = await createSite(t);
  await write('docs/current/guide.md', `# Guide\n\n${schema('dev')}\n`);
  const base = commit('Current still points at dev');
  await write('docs/current/guide.md', `# Guide\n\n${schema('v3.0.0')}\n`);
  commit('Pin Current to the release');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('checks edits next to versioned schema URLs against a divergent Next page', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = (ref, setup, extra = '') => `# Guide\n\n${extra}${schema(ref)}\n${setup}\n`;
  await write('docs/current/guide.md', guide('v3.0.0', 'Shared setup.'));
  await write('docs/next/guide.md', guide('dev', 'Shared setup.', 'Unreleased intro.\n\n'));
  const base = commit('Different docs with their own refs');
  await write('docs/current/guide.md', guide('v3.0.0', 'Fixed setup.'));
  commit('Fix Current only');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);
  await write('docs/next/guide.md', guide('dev', 'Fixed setup.', 'Unreleased intro.\n\n'));
  commit('Apply the fix to Next');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('checks additions and deletions for pages with versioned schema URLs', async t => {
  const { root, write, commit, base } = await createSite(t);
  await write('docs/current/new-page.md', `# New\n\n${schema('v3.0.0')}\n`);
  await write('docs/next/new-page.md', `# New\n\n${schema('dev')}\n`);
  const added = commit('Add matching pages with different schema refs');
  assert.deepEqual(await findDocsDrift(root, base), []);
  await rm(path.join(root, 'docs/current/new-page.md'));
  commit('Remove Current page only');
  assert.deepEqual(await findDocsDrift(root, added), ['new-page.md']);
  await rm(path.join(root, 'docs/next/new-page.md'));
  commit('Remove Next page too');
  assert.deepEqual(await findDocsDrift(root, added), []);
});

test('reports an edit missing from the corresponding trial despite matching text elsewhere in Next', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = (ref, firstAnswer) => `# Guide\n\n${schema(ref)}\n\n` +
    [firstAnswer, 15].map((answer, index) =>
      `## Trial ${index + 1}\n\nStart.\n\nBefore.\n\nAnswer: ${answer}\n\nAfter.\n\nEnd.\n`).join('\n');
  await write('docs/current/guide.md', guide('v3.0.0', 17));
  await write('docs/next/guide.md', guide('dev', 17));
  const base = commit('Base guide with two trials');
  await write('docs/current/guide.md', guide('v3.0.0', 15));
  commit('Change first trial only in Current');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);
  await write('docs/next/guide.md', guide('dev', 15));
  commit('Apply change to first trial in Next');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('reports a deletion from Current while Next still contains the text', async t => {
  const { root, write, commit } = await createSite(t);
  await write('docs/current/guide.md', '# Guide\n\nOld text.\n\nShared final text.\n');
  await write('docs/next/guide.md', '# Guide\n\nNew feature.\n\nOld text.\n\nShared final text.\n');
  const base = commit('Base guide with unreleased feature in Next');
  await write('docs/current/guide.md', '# Guide\n\nShared final text.\n');
  commit('Remove old text only from Current');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);
  await write('docs/next/guide.md', '# Guide\n\nNew feature.\n\nShared final text.\n');
  commit('Remove old text from Next');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('checks Unicode paths without Git quoting', async t => {
  const { root, write, commit, base } = await createSite(t);
  await write('docs/current/café.md', '# Café\n');
  commit('Add Unicode path in Current only');
  assert.deepEqual(await findDocsDrift(root, base), ['café.md']);
  await write('docs/next/café.md', '# Café\n');
  commit('Add matching page in Next');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('allows Next-only lines around shared edits and within new pages', async t => {
  const { root, write, commit } = await createSite(t);
  const list = item => `# Guide\n\n- First item\n- ${item}\n- Last item\n`;
  const extraItems = item => `Preview item A\n- ${item}\n- Preview item B`;
  await write('docs/current/guide.md', list('Old item'));
  await write('docs/next/guide.md', list(extraItems('Old item')));
  const base = commit('Base lists with extra items in Next');
  await write('docs/current/guide.md', list('New item'));
  await write('docs/next/guide.md', list(extraItems('New item')));
  await write('docs/current/new-page.md', `# New\n\n${schema('v3.0.0')}\n\nShared setup.\n`);
  await write('docs/next/new-page.md', `# New\n\n${schema('dev')}\n\nPreview feature.\n\nShared setup.\n`);
  commit('Make shared changes with extra Next content');
  assert.deepEqual(await findDocsDrift(root, base), []);
  await write('docs/next/new-page.md', `# New\n\n${schema('dev')}\n\nPreview feature.\n`);
  commit('Drop shared setup from Next');
  assert.deepEqual(await findDocsDrift(root, base), ['new-page.md']);
});

test('does not credit matching text in a Next replacement that spans a different section', async t => {
  const { root, write, commit } = await createSite(t);
  const before = '# Guide\n\n## First\nAnswer: 17\n## Second\nAnswer: 18\n';
  await write('docs/current/guide.md', before);
  await write('docs/next/guide.md', before);
  const base = commit('Shared answers');
  await write('docs/current/guide.md', before.replace('Answer: 17', 'Answer: 15'));
  await write('docs/next/guide.md', '# Guide\n\n## First (preview)\nReworked.\n## Second (preview)\nAnswer: 15\n');
  commit('Change Current answer and rewrite adjacent Next sections');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);
});

test('does not match a corrected answer under a new heading', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = '# Guide\n\n## First Trial\nAnswer: 17\n\n## Finish\nDone.\n';
  await write('docs/current/guide.md', guide);
  await write('docs/next/guide.md', guide);
  const base = commit('Share the trial');
  await write('docs/current/guide.md', guide.replace('17', '15'));
  await write('docs/next/guide.md', guide.replace('Answer: 17', 'Revised instructions.\n\n## Preview Trial\nAnswer: 15'));
  commit('Apply the answer to another trial in Next');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);
});

test('does not count a moved step as deleted; duplicates in other sections are fine', async t => {
  const { root, write, commit } = await createSite(t);
  const page = items => '# Guide\n\n## Setup\n' + items + '\n\n## Other Setup\n- Obsolete step.\n';
  const original = page('- Obsolete step.\n- First step.\n- Second step.');
  const fixed = page('- First step.\n- Second step.');
  await write('docs/current/guide.md', original);
  await write('docs/next/guide.md', original);
  const base = commit('Share the steps');
  await write('docs/current/guide.md', fixed);
  await write('docs/next/guide.md', page('- First step.\n- Second step.\n- Obsolete step.'));
  commit('Move the obsolete step instead of deleting it in Next');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);
  await write('docs/next/guide.md', fixed);
  commit('Remove the obsolete step from the matching section');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('matches a shared JSON answer when Next adds feedback', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = answer => '# Guide\n\n```json\n{\n  "answer": ' + answer + '\n}\n```\n';
  await write('docs/current/guide.md', guide('17'));
  await write('docs/next/guide.md', guide('17'));
  const base = commit('Share the answer');
  await write('docs/current/guide.md', guide('15'));
  await write('docs/next/guide.md', guide('15,\n  "feedback": {"incorrectText": "Try again."}'));
  commit('Correct the answer and add feedback in Next');
  assert.deepEqual(await findDocsDrift(root, base), []);
  await write('docs/next/guide.md', guide('17,\n  "feedback": {"incorrectText": "The answer is 15."}'));
  commit('Keep the wrong answer despite mentioning the correction in feedback');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);
});

test('matches a shared edit beside an existing Next rewrite', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = (setup, command) => '# Guide\n\n- ' + setup + '\n- ' + command + '\n- Finish.\n';
  await write('docs/current/guide.md', guide('Stable setup.', 'Old command.'));
  await write('docs/next/guide.md', guide('Unreleased setup.', 'Old command.'));
  const base = commit('Next already has different setup');
  await write('docs/current/guide.md', guide('Stable setup.', 'New command.'));
  await write('docs/next/guide.md', guide('Unreleased setup.', 'New command.'));
  commit('Update the command in both');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('checks a reordered section while allowing additional Next sections', async t => {
  const { root, write, commit } = await createSite(t);
  const intro = '# Guide\n\n';
  const first = '## First\nFirst content.\n\n';
  const second = '## Second\nSecond content.\n\n';
  const preview = '## Preview\nUnreleased content.\n';
  await write('docs/current/guide.md', intro + first + second);
  await write('docs/next/guide.md', intro + first + second + preview);
  const base = commit('Share section order');
  await write('docs/current/guide.md', intro + second + first);
  commit('Reorder Current only');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);
  await write('docs/next/guide.md', intro + second + preview + '\n' + first);
  commit('Apply shared order and keep the Next section');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('cannot find a corrected value in a different answer or its feedback', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = answers => '# Guide\n\n```json\n[\n' + answers + '\n]\n```\n';
  const answer = value => '  {\n    "id": "response",\n    "answer": ' + value + '\n  }';
  await write('docs/current/guide.md', guide(answer(17)));
  await write('docs/next/guide.md', guide(answer(17)));
  const base = commit('Share the answer');
  await write('docs/current/guide.md', guide(answer(15)));
  await write('docs/next/guide.md', guide(answer('16,\n    "feedback": {"incorrectText": "You entered 15."}')));
  commit('Mention the expected answer in feedback but use the wrong value');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);

  const preview = ',\n  {\n    "id": "preview",\n    "answer": 15\n  }';
  await write('docs/next/guide.md', guide(answer(20) + preview));
  commit('Use the expected value in another answer');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);

  await write('docs/next/guide.md', guide(answer(15) + preview));
  commit('Fix the shared answer next to the preview answer');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('anchors repeated Returns headings to their own functions', async t => {
  const { root, write, commit } = await createSite(t);
  const fn = (name, result) => '### ' + name + '\n\n### Returns\n' + result + '\n\n';
  const guide = (response, preview) => '# Functions\n\n' + fn('component()', 'Component.')
    + (preview ? fn('previewResponse()', preview) : '') + fn('response()', response);
  await write('docs/current/guide.md', guide('Old response.'));
  await write('docs/next/guide.md', guide('Old response.', 'Old response.'));
  const base = commit('Add an independent preview function in Next');
  await write('docs/current/guide.md', guide('Fixed response.'));
  await write('docs/next/guide.md', guide('Old response.', 'Fixed response.'));
  commit('Fix the wrong Returns section in Next');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);

  await write('docs/next/guide.md', guide('Fixed response.', 'Old response.'));
  commit('Fix the matching Returns section in Next');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('detects deletion moved across sections and allows pre-existing Next copies', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = (setup, deploy) => '# Guide\n\n' + setup + '## Deploy\n' + deploy + 'Shared deployment.\n';
  const obsolete = 'Old permission instructions.\n';
  const setup = '## Setup\n' + obsolete + '\n';
  await write('docs/current/guide.md', guide(setup, ''));
  await write('docs/next/guide.md', guide(setup, ''));
  const base = commit('Share the setup instructions');
  await write('docs/current/guide.md', guide('', ''));
  await write('docs/next/guide.md', guide('', obsolete));
  commit('Move removed text to another Next section');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);

  await write('docs/next/guide.md', guide(setup.replace('## Setup', '## Prepare'), ''));
  commit('Rename the removed Next section while retaining its content');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);

  await write('docs/current/guide.md', guide(setup, ''));
  await write('docs/next/guide.md', guide(setup, obsolete));
  const duplicateBase = commit('Next already has an independent duplicate');
  await write('docs/current/guide.md', guide('', ''));
  await write('docs/next/guide.md', guide('', obsolete));
  commit('Remove only the corresponding setup section');
  assert.deepEqual(await findDocsDrift(root, duplicateBase), []);
});

test('allows a corrected answer beside a separate Next-only use of the old value', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = (answer, extra = '') => '# Guide\n\n```json\n{\n  "id": "response",\n  "answer": '
    + answer + '\n}\n```\n\n' + extra;
  const extra = 'Next-only example.\n\n```json\n{\n  "id": "preview",\n  "answer": 17\n}\n```\n';
  await write('docs/current/guide.md', guide(17));
  await write('docs/next/guide.md', guide(17, extra));
  const base = commit('Share the answer');
  await write('docs/current/guide.md', guide(15));
  await write('docs/next/guide.md', guide(15, extra));
  commit('Correct the shared answer and keep the separate preview example');
  assert.deepEqual(await findDocsDrift(root, base), []);
});

test('checks only section order constraints introduced by Current', async t => {
  const { root, write, commit } = await createSite(t);
  const guide = (...titles) => '# Guide\n\n' + titles.map(title => '## ' + title + '\nText for ' + title + '.\n\n').join('');
  const before = guide('Alpha', 'Beta', 'Gamma', 'Delta');
  await write('docs/current/guide.md', before);
  await write('docs/next/guide.md', before);
  const base = commit('Share the original section order');
  await write('docs/current/guide.md', guide('Prerequisite', 'Alpha', 'Beta', 'Gamma', 'Delta'));
  await write('docs/next/guide.md', guide('Alpha', 'Prerequisite', 'Beta', 'Gamma', 'Delta'));
  commit('Put the new prerequisite in the wrong position in Next');
  assert.deepEqual(await findDocsDrift(root, base), ['guide.md']);

  await write('docs/current/guide.md', guide('Beta', 'Prerequisite', 'Alpha', 'Gamma', 'Delta'));
  await write('docs/next/guide.md', guide('Beta', 'Prerequisite', 'Alpha', 'Delta', 'Gamma'));
  commit('Apply the prerequisite order and keep the separate Next reorder');
  assert.deepEqual(await findDocsDrift(root, base), []);
});
