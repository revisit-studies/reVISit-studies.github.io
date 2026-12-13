import assert from 'node:assert/strict';
import test from 'node:test';
import { rewriteMovedLinks } from './syncStudyDocs.mjs';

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
