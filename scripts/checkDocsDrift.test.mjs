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
