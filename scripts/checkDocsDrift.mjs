import { isUtf8 } from 'node:buffer';
import { execFileSync, spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { retargetDocsSchemaLinks } from './docsSchemaLinks.mjs';

const maxBuffer = 512 * 1024 * 1024;
// Builds regenerate these from the study repository, so Next follows study dev.
const generatedDirectories = ['typedoc/', 'libraries/'];

function diffEdits(directory, target) {
  const diff = spawnSync('git', [
    'diff', '--no-index', '--no-ext-diff', '--no-textconv', '--no-color',
    '--unified=0', '--no-indent-heuristic', '--', 'base', target,
  ], { cwd: directory, encoding: 'utf8', maxBuffer });
  if (diff.status === 0) return [];
  if (diff.status !== 1) throw diff.error ?? new Error(diff.stderr || 'Could not diff docs.');

  const edits = [];
  let edit;
  for (const line of diff.stdout.split('\n')) {
    const hunk = /^@@ -(\d+)(?:,(\d+))? \+\d+(?:,\d+)? @@/.exec(line);
    if (hunk) {
      const count = Number(hunk[2] ?? 1);
      const start = Number(hunk[1]) - (count === 0 ? 0 : 1);
      edit = { start, end: start + count, added: [], removed: [] };
      edits.push(edit);
    } else if (edit && line.startsWith('+')) {
      edit.added.push(line.slice(1));
    } else if (edit && line.startsWith('-')) {
      edit.removed.push(line.slice(1));
    }
  }
  return edits;
}

// Authored docs use ATX headings. Track ancestors and repeated titles so a
// preview section cannot satisfy an edit to a different section of the page.
function markdownSections(text) {
  const sections = new Map([['', []]]);
  const occurrences = new Map();
  const ancestors = [];
  let lines = sections.get('');
  let fence;
  const source = text.split('\n');
  const frontMatterEnd = source[0]?.trim() === '---'
    ? source.findIndex((line, index) => index > 0 && /^(---|\.\.\.)\s*$/.test(line))
    : -1;
  for (const [index, line] of source.entries()) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (index > frontMatterEnd) {
      if (fence) {
        if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) {
          fence = undefined;
        }
      } else if (marker) {
        fence = marker[1];
      } else {
        const heading = /^ {0,3}(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/.exec(line);
        if (heading) {
          const depth = heading[1].length;
          while (ancestors.at(-1)?.depth >= depth) ancestors.pop();
          const parent = ancestors.at(-1)?.key ?? '';
          const title = JSON.stringify([parent, depth, heading[2]]);
          const occurrence = (occurrences.get(title) ?? 0) + 1;
          occurrences.set(title, occurrence);
          const key = `${title}:${occurrence}`;
          ancestors.push({ depth, key });
          lines = [];
          sections.set(key, lines);
        }
      }
    }
    lines.push(line);
  }
  return sections;
}

function compareEdits(currentEdits, nextEdits) {
  return currentEdits.every(edit => {
    let { start, end } = edit;
    // Next can retain a blank separator for an unreleased paragraph.
    if (!edit.added.length && edit.removed.some(line => line.trim())) {
      while (!edit.removed[start - edit.start].trim()) start += 1;
      while (!edit.removed[end - edit.start - 1].trim()) end -= 1;
    }
    const match = nextEdits.find(candidate => edit.added.length
      ? candidate.start === start && candidate.end === end
      : candidate.start <= start && candidate.end >= end);
    if (!match) return false;

    let index = 0;
    for (const line of edit.added) {
      index = match.added.indexOf(line, index);
      if (index === -1) return false;
      index += 1;
    }
    return true;
  });
}

function compareText(directory, previous, current, next) {
  writeFileSync(path.join(directory, 'base'), previous);
  writeFileSync(path.join(directory, 'current'), current);
  writeFileSync(path.join(directory, 'next'), next);
  return [diffEdits(directory, 'current'), diffEdits(directory, 'next')];
}

function countLine(lines, line) {
  return lines.filter(candidate => candidate === line).length;
}

function sectionChangesAreInNext(directory, previous, current, next, markdown) {
  const [currentEdits, nextEdits] = compareText(directory, ...[previous, current, next].map(lines => lines.join('\n')));
  // Git represents a moved paragraph or step as removal plus insertion.
  for (const { removed } of currentEdits) {
    for (const line of removed) {
      if (line.trim() && countLine(previous, line) > countLine(current, line)
        && countLine(next, line) > countLine(current, line)) return false;
    }
  }
  if (compareEdits(currentEdits, nextEdits)) return true;
  if (!markdown) return false;

  // Compare smaller edits in the same section when Git grouped unrelated
  // changes into a line hunk, e.g. a shared JSON value and a Next-only field.
  const tokens = lines => (lines.join('\n').match(/[\p{L}\p{N}\p{M}_]+|[ \t]+|[^\p{L}\p{N}\p{M}_ \t]/gu) ?? [])
    .map(token => JSON.stringify(token)).join('\n');
  return compareEdits(...compareText(directory, ...[previous, current, next].map(tokens)));
}

function textChangesAreInNext(directory, [previous, current, next], markdown) {
  if (current === next) return true;
  const sections = text => markdown ? markdownSections(text) : new Map([['', text.split('\n')]]);
  const previousSections = sections(previous);
  const currentSections = sections(current);
  const nextSections = sections(next);
  const common = key => previousSections.has(key) && currentSections.has(key);
  const order = map => JSON.stringify([...map.keys()].filter(common));
  const currentOrder = order(currentSections);
  if (currentOrder !== order(previousSections) && currentOrder !== order(nextSections)) return false;
  for (const key of new Set([...previousSections.keys(), ...currentSections.keys()])) {
    const before = previousSections.get(key) ?? [];
    const after = currentSections.get(key);
    const matched = nextSections.get(key);
    if (!after) {
      if (matched) return false;
      continue;
    }
    if (before.join('\n') === after.join('\n')) continue;
    if (!matched) return false;
    if (after.join('\n') === matched.join('\n')) continue;
    if (!sectionChangesAreInNext(directory, before, after, matched, markdown)) return false;
  }
  return true;
}

// Lists hand-written docs/current files whose changes since base are missing from docs/next.
export async function findDocsDrift(siteDir, base, head = 'HEAD') {
  const git = (args, options = {}) => execFileSync('git', args, { cwd: siteDir, encoding: 'utf8', maxBuffer, ...options });
  const blob = (ref, file) => {
    try {
      return git(['rev-parse', '--verify', '--quiet', `${ref}:${file}`], {
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
    } catch (error) {
      if (error.status !== 1) throw error;
      return undefined;
    }
  };
  const ancestor = git(['merge-base', base, head]).trim();
  const changed = git(['diff', '--name-only', '--no-renames', '-z', ancestor, head, '--', 'docs/current'])
    .split('\0')
    .filter(Boolean)
    .map(file => file.slice('docs/current/'.length))
    .filter(file => !generatedDirectories.some(directory => file.startsWith(directory)));
  if (!changed.length) return [];

  const scratch = await mkdtemp(path.join(os.tmpdir(), 'revisit-docs-drift-'));
  try {
    return changed.filter(file => {
      const previousBlob = blob(ancestor, `docs/current/${file}`);
      const currentBlob = blob(head, `docs/current/${file}`);
      const nextBlob = blob(head, `docs/next/${file}`);
      if (currentBlob === nextBlob || previousBlob === currentBlob) return false;
      if (!currentBlob) return true;

      const files = [previousBlob, currentBlob, nextBlob].map(id =>
        id ? git(['cat-file', 'blob', id], { encoding: 'buffer' }) : Buffer.alloc(0));
      // Binary assets must match exactly. The blob check above handles a match.
      if (files.some(content => content.includes(0) || !isUtf8(content))) return true;
      const markdown = /\.mdx?$/.test(file);
      const text = files.map(content => {
        const decoded = content.toString('utf8');
        return markdown ? retargetDocsSchemaLinks(decoded, file, 'dev') : decoded;
      });
      if (previousBlob && text[0] === text[1]) return false;
      return !nextBlob || !textChangesAreInNext(scratch, text, markdown);
    });
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [base, head = 'HEAD'] = process.argv.slice(2);
  if (!base) throw new Error('Usage: node scripts/checkDocsDrift.mjs <base-ref> [head-ref]');
  const drifted = await findDocsDrift(process.cwd(), base, head);
  if (drifted.length) {
    console.error('These docs/current changes are missing from docs/next. Apply the same change to both, because releases replace current with next:');
    for (const file of drifted) console.error(`  docs/current/${file} -> docs/next/${file}`);
    process.exit(1);
  }
  console.log('Every docs/current change is also in docs/next.');
}
