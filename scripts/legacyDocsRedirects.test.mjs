import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import legacyDocsRedirects, { movedDocRoutes } from './legacyDocsRedirects.mjs';

const moved = new Map(movedDocRoutes);
// The page a moved route ends up at after following every later move.
const finalRoute = route => (moved.has(route) ? finalRoute(moved.get(route)) : route);
// Targets of the redirects other than moved docs.
const otherTargets = [
    ...['v1.0.6', 'v2.0.2', 'v2.1.1', 'v2.3.2', 'v2.4.4'].map(version => `docs/${version}/introduction/`),
    'docs/introduction/',
    'docs/typedoc/type-aliases/MatrixResponse/',
    'docs/typedoc/type-aliases/RankingResponse/',
    'docs/v2.4.4/typedoc/interfaces/Option/',
    'docs/v1.0.6/data-and-deployment/',
    'docs/v1.0.6/data-and-deployment/firebase-setup/',
    'docs/v1.0.6/data-and-deployment/deploying-to-static-website/',
    'docs/v1.0.6/analysis/dashboard/',
    'docs/v1.0.6/typedoc/interfaces/LongTextResponse/',
    'docs/v1.0.6/typedoc/globals/',
    'adoption/',
];

test('retired versions preserve matching topics in a prefixed build', async t => {
  const outDir = await mkdtemp(path.join(os.tmpdir(), 'revisit-redirects-'));
  t.after(() => rm(outDir, { recursive: true, force: true }));
  await writeFile(path.join(outDir, '404.html'), '<html><head></head></html>');
  const baseUrl = '/PR312/';
  const routes = [
    ...otherTargets,
    ...movedDocRoutes.map(([, to]) => finalRoute(to).slice(1)),
  ];
  await legacyDocsRedirects().postBuild({ baseUrl, outDir, routesPaths: routes.map(route => baseUrl + route) });

  for (const [from] of movedDocRoutes) {
    const file = path.join(outDir, from.slice(1), 'index.html');
    assert.ok((await readFile(file, 'utf8')).includes(`href="${baseUrl}${finalRoute(from).slice(1)}"`), file);
  }

  for (const beta of [5, 6, 8, 10, 11, 12]) {
    for (const topic of ['firebase-setup', 'deploying-to-static-website']) {
      const file = path.join(outDir, 'docs', `v1.0.0-beta${beta}`, 'tutorials', topic, 'index.html');
      const target = `${baseUrl}docs/v1.0.6/data-and-deployment/${topic}/`;
      const html = await readFile(file, 'utf8');
      assert.ok(html.includes(`href="${target}"`), file);
    }
  }

  for (const patch of [0, 1, 2, 3]) {
    const file = path.join(outDir, 'docs', `v2.4.${patch}`, 'typedoc/interfaces/Option/index.html');
    assert.ok((await readFile(file, 'utf8')).includes('href="/PR312/docs/v2.4.4/typedoc/interfaces/Option/"'), file);
  }

  const samePath = path.join(outDir, 'docs/v1.0.0-beta5/data-and-deployment/firebase-setup/index.html');
  assert.ok((await readFile(samePath, 'utf8')).includes('href="/PR312/docs/v1.0.6/data-and-deployment/firebase-setup/"'));
});

test('moves only redirect where the old page no longer exists', async t => {
  const outDir = await mkdtemp(path.join(os.tmpdir(), 'revisit-redirects-'));
  t.after(() => rm(outDir, { recursive: true, force: true }));
  await writeFile(path.join(outDir, '404.html'), '<html><head></head></html>');
  // Current still has the old Designing Studies pages (Recording Audio not yet in a subfolder); Next has moved them.
  const isDesigning = route => route.startsWith('/docs/designing-studies/');
  const routes = [
    ...otherTargets.map(route => `/${route}`),
    ...movedDocRoutes.map(([from]) => from)
      .filter(route => isDesigning(route) && route !== '/docs/designing-studies/think-aloud/'),
    ...movedDocRoutes.map(([, to]) => finalRoute(to)).filter(route => !isDesigning(route)),
  ];
  await legacyDocsRedirects().postBuild({ baseUrl: '/', outDir, routesPaths: routes });
  const read = route => readFile(path.join(outDir, route.slice(1), 'index.html'), 'utf8');

  await assert.rejects(read('/docs/designing-studies/vega-stimulus/'), { code: 'ENOENT' });
  assert.ok((await read('/docs/designing-studies/think-aloud/')).includes('href="/docs/designing-studies/recording-audio/"'));
  assert.ok((await read('/docs/next/designing-studies/think-aloud/')).includes('href="/docs/next/designing-studies/recording/recording-audio/"'));
  assert.ok((await read('/docs/next/designing-studies/vega-stimulus/')).includes('href="/docs/next/designing-studies/components/vega/"'));
});
