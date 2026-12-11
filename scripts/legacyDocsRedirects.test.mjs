import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import legacyDocsRedirects, { movedDocs } from './legacyDocsRedirects.mjs';

test('retired beta tutorial URLs preserve their topic in a prefixed build', async t => {
  const outDir = await mkdtemp(path.join(os.tmpdir(), 'revisit-redirects-'));
  t.after(() => rm(outDir, { recursive: true, force: true }));
  await writeFile(path.join(outDir, '404.html'), '<html><head></head></html>');
  const baseUrl = '/PR312/';
  const routes = [
    ...['v1.0.6', 'v2.0.2', 'v2.1.1', 'v2.3.2', 'v2.4.3'].map(version => `docs/${version}/introduction/`),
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
    ...['', 'next/'].flatMap(tree => movedDocs.map(([, to]) => `docs/${tree}${to}/`)),
  ];
  await legacyDocsRedirects().postBuild({ baseUrl, outDir, routesPaths: routes.map(route => baseUrl + route) });

  for (const tree of ['', 'next/']) {
    for (const [from, to] of movedDocs) {
      const file = path.join(outDir, 'docs', tree, from, 'index.html');
      assert.ok((await readFile(file, 'utf8')).includes(`href="${baseUrl}docs/${tree}${to}/"`), file);
    }
  }

  for (const beta of [5, 6, 8, 10, 11, 12]) {
    for (const topic of ['firebase-setup', 'deploying-to-static-website']) {
      const file = path.join(outDir, 'docs', `v1.0.0-beta${beta}`, 'tutorials', topic, 'index.html');
      const target = `${baseUrl}docs/v1.0.6/data-and-deployment/${topic}/`;
      const html = await readFile(file, 'utf8');
      assert.ok(html.includes(`href="${target}"`), file);
    }
  }

  const samePath = path.join(outDir, 'docs/v1.0.0-beta5/data-and-deployment/firebase-setup/index.html');
  assert.ok((await readFile(samePath, 'utf8')).includes('href="/PR312/docs/v1.0.6/data-and-deployment/firebase-setup/"'));
});
