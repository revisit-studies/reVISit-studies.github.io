import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { checkDocsSchemaLinks, pinPromotedSchemaLinks } from './docsSchemaLinks.mjs';

test('schema refs follow the docs tree while historical examples and generated docs retain their own refs', async t => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'revisit-schema-links-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const schema = ref => `https://raw.githubusercontent.com/revisit-studies/study/${ref}/src/parser/StudyConfigSchema.json`;
  const vega = 'https://vega.github.io/schema/vega/v5.json';
  const write = async (relative, text) => {
    const file = path.join(root, relative);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, text);
  };
  await write('current-release.json', '{"version":"v3.0.1"}');
  await write('docs/current/guide.md', schema('dev'));
  await write('docs/next/guide.mdx', `${schema('v3.0.0')}\n${vega}`);
  await write('docs/next/revisitpy-reference/functions.md', schema('v2.0.0-rc5'));
  await write('docs/next/typedoc/example.md', schema('v2.0.0'));

  assert.deepEqual(await checkDocsSchemaLinks(root), [
    `docs/current/guide.md: expected v3.0.1 in ${schema('dev')}`,
    `docs/next/guide.mdx: expected dev in ${schema('v3.0.0')}`,
  ]);

  const next = path.join(root, 'docs/next');
  await pinPromotedSchemaLinks(next, 'v3.0.1');
  assert.equal(await readFile(path.join(next, 'guide.mdx'), 'utf8'), `${schema('v3.0.1')}\n${vega}`);
  assert.equal(await readFile(path.join(next, 'revisitpy-reference/functions.md'), 'utf8'), schema('v2.0.0-rc5'));
  assert.equal(await readFile(path.join(next, 'typedoc/example.md'), 'utf8'), schema('v2.0.0'));

  await write('docs/current/guide.md', schema('v3.0.1'));
  await write('docs/next/guide.mdx', `${schema('dev')}\n${vega}`);
  assert.deepEqual(await checkDocsSchemaLinks(root), []);
});
