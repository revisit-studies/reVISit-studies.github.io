import { existsSync } from 'node:fs';
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { movedDocRoutes } from './legacyDocsRedirects.mjs';

const movedRoutes = new Map(movedDocRoutes);
const docsLink = /((?:https:\/\/revisit\.dev)?)(\/docs\/[A-Za-z0-9/_.-]*)/g;

// Unversioned /docs/ links in a generated page resolve against the docs tree that page is in
// (src/utils/versionedLinks.mjs sends them to /docs/next/ on Next pages). The study repo may
// already use the locations of an unreleased restructure, or still use old ones. Point each link
// to a moved page at whichever of its old or new locations that tree has, so the build's
// broken-link check passes before redirects exist. `isPublished` reports whether a route exists there.
const previousRoutes = new Map(movedDocRoutes.map(([from, to]) => [to, from]));

export function rewriteMovedLinks(text, isPublished = route => !movedRoutes.has(route)) {
  return text.replace(docsLink, (match, site, route) => {
    const from = route.endsWith('/') ? route : `${route}/`;
    if (isPublished(from)) return match;
    let target = movedRoutes.get(from);
    while (target && movedRoutes.has(target) && !isPublished(target)) target = movedRoutes.get(target);
    if (!target || !isPublished(target)) {
      target = previousRoutes.get(from);
      while (target && previousRoutes.has(target) && !isPublished(target)) target = previousRoutes.get(target);
    }
    if (!target || !isPublished(target)) return match;
    return site + (route.endsWith('/') ? target : target.slice(0, -1));
  });
}

export function publishedPages(linkTree) {
  return route => {
    if (!route.startsWith('/docs/') || route.startsWith('/docs/next/')) return false;
    const page = path.join(linkTree, route.slice('/docs/'.length, -1));
    return ['.md', '.mdx', '/index.md', '/index.mdx'].some(ending => existsSync(page + ending));
  };
}

export async function rewriteMovedLinksIn(directory, isPublished, files = /\.mdx?$/) {
  for (const entry of await readdir(directory, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !files.test(entry.name)) continue;
    const file = path.join(entry.parentPath, entry.name);
    const text = await readFile(file, 'utf8');
    const updated = rewriteMovedLinks(text, isPublished);
    if (updated !== text) await writeFile(file, updated);
  }
}

// linkTree is the docs tree that the generated pages' /docs/ links resolve to: the tree they are copied into.
export async function syncStudyDocs(studyDir, docsDir, linkTree = docsDir) {
  const directories = [['docs', 'typedoc'], ['docsLibraries', 'libraries']];
  // Validate both inputs before replacing either generated directory.
  for (const [source] of directories) {
    if (!(await readdir(path.join(studyDir, source))).length) {
      throw new Error(`Generated study directory is empty: ${source}`);
    }
  }
  for (const [source, destination] of directories) {
    const target = path.join(docsDir, destination);
    await rm(target, { recursive: true, force: true });
    await cp(path.join(studyDir, source), target, { recursive: true });
    await rewriteMovedLinksIn(target, publishedPages(linkTree));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [studyDir, docsDir] = process.argv.slice(2);
  if (!studyDir || !docsDir) throw new Error('Usage: node scripts/syncStudyDocs.mjs <study-dir> <docs-dir>');
  await syncStudyDocs(studyDir, docsDir);
}
