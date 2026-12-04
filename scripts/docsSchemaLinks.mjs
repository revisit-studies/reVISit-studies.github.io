import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const schemaUrl = /(https:\/\/raw\.githubusercontent\.com\/revisit-studies\/study\/)([^\s"'<>`]+?)(\/src\/parser\/[\w-]+Schema\.json)\b/g;

// These examples explicitly target older versions of the Python API.
const historicalPins = new Map([
  ['revisitpy-reference/functions.md', 'v2.0.0-rc5'],
  ['revisitpy/examples/example_jnd_study.md', 'v2.0.0-rc1'],
  ['revisitpy/examples/example_expanding_html_study.md', 'v2.0.0'],
  ['revisitpy/examples/example_simple_html.md', 'v2.0.0'],
]);

async function* markdownFiles(root, directory = '') {
  for (const entry of await readdir(path.join(root, directory), { withFileTypes: true })) {
    const relative = path.posix.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (relative !== 'typedoc' && relative !== 'libraries') yield* markdownFiles(root, relative);
    } else if (entry.isFile() && /\.mdx?$/.test(entry.name)) {
      yield relative;
    }
  }
}

export function retargetDocsSchemaLinks(text, relative, targetRef) {
  return text.replace(schemaUrl, (url, prefix, ref, suffix) =>
    ref === historicalPins.get(relative) ? url : `${prefix}${targetRef}${suffix}`);
}

export async function pinPromotedSchemaLinks(docsDir, tag) {
  for await (const relative of markdownFiles(docsDir)) {
    const file = path.join(docsDir, relative);
    const original = await readFile(file, 'utf8');
    const pinned = retargetDocsSchemaLinks(original, relative, tag);
    if (pinned !== original) await writeFile(file, pinned);
  }
}

export async function checkDocsSchemaLinks(siteDir) {
  const { version } = JSON.parse(await readFile(path.join(siteDir, 'current-release.json'), 'utf8'));
  if (!/^v\d+\.\d+\.\d+$/.test(version)) throw new Error('current-release.json must specify a stable study tag.');
  const errors = [];
  for (const [tree, expected] of [['current', version], ['next', 'dev']]) {
    const docsDir = path.join(siteDir, 'docs', tree);
    for await (const relative of markdownFiles(docsDir)) {
      const text = await readFile(path.join(docsDir, relative), 'utf8');
      for (const [url, , ref] of text.matchAll(schemaUrl)) {
        if (ref === expected || ref === historicalPins.get(relative)) continue;
        errors.push(`docs/${tree}/${relative}: expected ${expected} in ${url}`);
      }
    }
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const errors = await checkDocsSchemaLinks(process.cwd());
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  }
}
