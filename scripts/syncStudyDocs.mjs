import { existsSync } from 'node:fs';
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { movedDocRoutes } from './legacyDocsRedirects.mjs';

const movedRoutes = new Map(movedDocRoutes);
const docsLink = /((?:https:\/\/revisit\.dev)?)(\/docs\/[A-Za-z0-9/_.-]*)/g;

// Generated pages link to the published (Current) docs, but the study repo may already use the
// locations of an unreleased restructure, or still use old ones. Point each link to a moved page
// at whichever of its old or new locations the published docs have, so the build's broken-link
// check passes before redirects exist. `isPublished` reports whether a /docs/ route exists there.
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

function publishedPages(publishedDir) {
  return route => {
    if (!route.startsWith('/docs/') || route.startsWith('/docs/next/')) return false;
    const page = path.join(publishedDir, route.slice('/docs/'.length, -1));
    return ['.md', '.mdx', '/index.md', '/index.mdx'].some(ending => existsSync(page + ending));
  };
}

export async function rewriteMovedLinksIn(directory, isPublished) {
  for (const entry of await readdir(directory, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !/\.mdx?$/.test(entry.name)) continue;
    const file = path.join(entry.parentPath, entry.name);
    const text = await readFile(file, 'utf8');
    const updated = rewriteMovedLinks(text, isPublished);
    if (updated !== text) await writeFile(file, updated);
  }
}

// publishedDir is the docs tree that /docs/ links resolve to: docs/current, or the promoted tree during a release.
export async function syncStudyDocs(studyDir, docsDir, publishedDir = path.join(path.dirname(docsDir), 'current')) {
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
    await rewriteMovedLinksIn(target, publishedPages(publishedDir));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [studyDir, docsDir] = process.argv.slice(2);
  if (!studyDir || !docsDir) throw new Error('Usage: node scripts/syncStudyDocs.mjs <study-dir> <docs-dir>');
  await syncStudyDocs(studyDir, docsDir);
}
