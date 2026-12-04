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
  let section = { lines: [] };
  const sections = [section];
  const ancestors = [];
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
          section = { depth, parent: ancestors.at(-1), title: heading[2], lines: [] };
          ancestors.push(section);
          sections.push(section);
        }
      }
    }
    section.lines.push(line);
  }
  return sections;
}

function headingCounts(sections) {
  const counts = new Map();
  for (const { depth, title } of sections.slice(1)) {
    const key = JSON.stringify([depth, title]);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

function sectionMaps(documents) {
  const counts = documents.map(headingCounts);
  const repeated = new Set(counts.flatMap(count => [...count].filter(([, n]) => n > 1).map(([key]) => key)));
  const shared = new Set([...counts[1].keys()].filter(key => counts[1].get(key) === 1 && counts[3].get(key) === 1));
  return documents.map(document => {
    const keys = new Map();
    const anchors = new Map();
    const occurrences = new Map();
    return new Map(document.map(section => {
      if (!section.title) return ['', section.lines];
      const parent = keys.get(section.parent) ?? '';
      const title = JSON.stringify([section.depth, section.title]);
      // Same-level labels such as Returns belong to the nearest shared
      // function heading. Ignore new Next-only function headings as anchors.
      const identity = JSON.stringify([parent, title, repeated.has(title) ? anchors.get(parent) : undefined]);
      const index = (occurrences.get(identity) ?? 0) + 1;
      occurrences.set(identity, index);
      const key = `${identity}:${index}`;
      keys.set(section, key);
      if (shared.has(title)) anchors.set(parent, title);
      return [key, section.lines];
    }));
  });
}

function tokens(text) {
  return text.match(/[\p{L}\p{N}\p{M}_]+|[ \t]+|[^\p{L}\p{N}\p{M}_ \t]/gu) ?? [];
}

function matchesReplacement(edit, candidate, byLine) {
  if (!byLine || edit.removed.length !== edit.added.length) {
    return edit.added.every((line, index) => candidate.added[index] === line);
  }

  let position = 0;
  return edit.added.every((line, index) => {
    const before = tokens(edit.removed[index]);
    const after = tokens(line);
    const shared = Math.min(before.length, after.length);
    let start = 0;
    while (start < shared && before[start] === after[start]) start += 1;
    let end = 0;
    while (end < shared - start && before.at(-1 - end) === after.at(-1 - end)) end += 1;
    const prefix = before.slice(0, start).join('');
    const suffix = end ? before.slice(-end).join('') : '';
    const match = candidate.added.findIndex((added, i) =>
      i >= position && added.startsWith(prefix) && added.endsWith(suffix));
    position = match + 1;
    return match !== -1 && candidate.added[match] === line;
  });
}

function compareEdits(currentEdits, nextEdits, byLine = true) {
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

    if (edit.removed.length) {
      // Replacements begin at the old text's position. A matching value
      // elsewhere in the same hunk is not evidence the replacement was made.
      return matchesReplacement(edit, match, byLine);
    }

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

function countLines(lines) {
  const counts = new Map();
  for (const line of lines) {
    if (line.trim()) counts.set(line, (counts.get(line) ?? 0) + 1);
  }
  return counts;
}

function editsAreInNext(directory, previous, current, next, currentEdits, nextEdits, markdown) {
  if (compareEdits(currentEdits, nextEdits)) return true;
  if (!markdown) return false;

  // Compare smaller edits in the same section when Git grouped unrelated
  // changes into a line hunk, e.g. a shared JSON value and a Next-only field.
  const asTokenLines = lines => tokens(lines.join('\n')).map(token => JSON.stringify(token)).join('\n');
  return compareEdits(...compareText(directory, ...[previous, current, next].map(asTokenLines)), false);
}

function sectionOrderIsInNext(previous, current, next) {
  const positions = sections => new Map([...sections.keys()].map((key, index) => [key, index]));
  const before = positions(previous);
  const after = positions(next);
  const shared = [...current.keys()].filter(key => after.has(key));
  return shared.every((first, index) => shared.slice(index + 1).every(second => {
    // Enforce only a new ordering constraint or one that Current reversed.
    const alreadyOrdered = before.has(first) && before.has(second) && before.get(first) < before.get(second);
    return alreadyOrdered || after.get(first) < after.get(second);
  }));
}

function textChangesAreInNext(directory, [previous, current, previousNext, next], markdown) {
  if (current === next) return true;
  const documents = [previous, current, previousNext, next];
  const [previousSections, currentSections, baseNextSections, nextSections] = markdown
    ? sectionMaps(documents.map(markdownSections))
    : documents.map(text => new Map([['', text.split('\n')]]));
  if (!sectionOrderIsInNext(previousSections, currentSections, nextSections)) return false;

  const oldNextCounts = countLines(previousNext.split('\n'));
  const nextCounts = countLines(next.split('\n'));
  const requiredRemovals = new Map();
  for (const [key, before] of previousSections) {
    const after = currentSections.get(key) ?? [];
    const previousMatching = baseNextSections.get(key) ?? [];
    const matching = nextSections.get(key);
    if (before.join('\n') === after.join('\n')) continue;

    let removed = before;
    if (currentSections.has(key)) {
      if (!matching) return false;
      const [currentEdits, nextEdits] = compareText(directory, ...[before, after, matching].map(lines => lines.join('\n')));
      if (!editsAreInNext(directory, before, after, matching, currentEdits, nextEdits, markdown)) return false;
      removed = currentEdits.filter(edit => !edit.added.length).flatMap(edit => edit.removed);
    } else if (matching) {
      return false;
    }

    // A deletion must reduce the number of copies that belonged to the
    // corresponding section at the base; independent preview copies can stay.
    const beforeCounts = countLines(before);
    const afterCounts = countLines(after);
    const previousMatchingCounts = countLines(previousMatching);
    for (const [line, count] of countLines(removed)) {
      const removedCount = Math.min(count, beforeCounts.get(line) - (afterCounts.get(line) ?? 0), previousMatchingCounts.get(line) ?? 0);
      if (removedCount > 0) requiredRemovals.set(line, (requiredRemovals.get(line) ?? 0) + removedCount);
    }
  }
  for (const [key, after] of currentSections) {
    if (previousSections.has(key)) continue;
    const matching = nextSections.get(key);
    if (!matching || !compareEdits(...compareText(directory, '', after.join('\n'), matching.join('\n')))) return false;
  }
  const oldCurrentCounts = countLines(previous.split('\n'));
  const currentCounts = countLines(current.split('\n'));
  return [...requiredRemovals].every(([line, count]) => {
    const removedFromPage = (oldCurrentCounts.get(line) ?? 0) - (currentCounts.get(line) ?? 0);
    const required = Math.min(count, removedFromPage);
    return required <= 0 || (nextCounts.get(line) ?? 0) <= oldNextCounts.get(line) - required;
  });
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

      const previousNextBlob = blob(ancestor, `docs/next/${file}`);
      const files = [previousBlob, currentBlob, previousNextBlob, nextBlob].map(id =>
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
