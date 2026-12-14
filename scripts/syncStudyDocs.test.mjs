import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { rewriteMovedLinks, syncStudyDocs } from './syncStudyDocs.mjs';

test('generated pages link to the new location of moved docs', () => {
  assert.equal(
    rewriteMovedLinks('[Screen](https://revisit.dev/docs/designing-studies/record-screen/)'),
    '[Screen](https://revisit.dev/docs/designing-studies/recording/record-screen/)',
  );
  assert.equal(
    rewriteMovedLinks('[Forms](/docs/designing-studies/forms#options)'),
    '[Forms](/docs/designing-studies/responses/forms#options)',
  );
  assert.equal(
    rewriteMovedLinks('[Sequences](https://revisit.dev/docs/designing-studies/sequences/study-sequences/)'),
    '[Sequences](https://revisit.dev/docs/designing-studies/sequences/study-sequences/)',
  );
});

test('generated links keep their old location until the published docs move', () => {
  const published = new Set(['/docs/designing-studies/record-screen/', '/docs/designing-studies/recording-audio/']);
  const isPublished = route => published.has(route);
  const link = '[Screen](https://revisit.dev/docs/designing-studies/record-screen/)';
  assert.equal(rewriteMovedLinks(link, isPublished), link);
  // A chain of moves stops at the page the published docs have.
  assert.equal(
    rewriteMovedLinks('[Audio](/docs/designing-studies/think-aloud/)', isPublished),
    '[Audio](/docs/designing-studies/recording-audio/)',
  );
});

test('generated links to an unreleased location point back to the published page', () => {
  const published = new Set(['/docs/designing-studies/record-screen/', '/docs/designing-studies/recording-audio/']);
  const isPublished = route => published.has(route);
  assert.equal(
    rewriteMovedLinks('[Screen](https://revisit.dev/docs/designing-studies/recording/record-screen/)', isPublished),
    '[Screen](https://revisit.dev/docs/designing-studies/record-screen/)',
  );
  assert.equal(
    rewriteMovedLinks('[Audio](/docs/designing-studies/recording/recording-audio/)', isPublished),
    '[Audio](/docs/designing-studies/recording-audio/)',
  );
});

test('generated links follow the docs tree they are copied into', async () => {
  // Next pages resolve unversioned /docs/ links against Next, even while Current keeps the old page.
  const root = await mkdtemp(path.join(os.tmpdir(), 'sync-study-docs-'));
  try {
    const study = path.join(root, 'study');
    for (const dir of ['docs', 'docsLibraries']) await mkdir(path.join(study, dir), { recursive: true });
    await writeFile(path.join(study, 'docs/index.md'), '# Reference\n');
    const link = '[Screen](https://revisit.dev/docs/designing-studies/record-screen/)';
    await writeFile(path.join(study, 'docsLibraries/screen-recording.md'), `${link}\n`);
    const current = path.join(root, 'docs/current/designing-studies');
    const next = path.join(root, 'docs/next/designing-studies/recording');
    await mkdir(current, { recursive: true });
    await mkdir(next, { recursive: true });
    await writeFile(path.join(current, 'record-screen.md'), '# Record Screen\n');
    await writeFile(path.join(next, 'record-screen.md'), '# Record Screen\n');

    await syncStudyDocs(study, path.join(root, 'docs/next'));
    assert.equal(
      await readFile(path.join(root, 'docs/next/libraries/screen-recording.md'), 'utf8'),
      '[Screen](https://revisit.dev/docs/designing-studies/recording/record-screen/)\n',
    );
    await syncStudyDocs(study, path.join(root, 'docs/current'));
    assert.equal(await readFile(path.join(root, 'docs/current/libraries/screen-recording.md'), 'utf8'), `${link}\n`);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
