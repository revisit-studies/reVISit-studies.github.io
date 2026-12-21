import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

// These beta releases published the Firebase setup and deployment guides under /tutorials/.
const betaTutorialVersions = [
  'v1.0.0-beta5', 'v1.0.0-beta6', 'v1.0.0-beta8',
  'v1.0.0-beta10', 'v1.0.0-beta11', 'v1.0.0-beta12',
];

// Every retired prefix recorded in versions.json history has a retained archive.
const retiredVersions = {
  'v1.0.6': [
    '0.1.0',
    ...betaTutorialVersions,
    'v1.0.0-beta13', 'v1.0.0-beta14',
    'v1.0.0-beta15', 'v1.0.0-beta16',
    'v1.0.0', 'v1.0.1', 'v1.0.2', 'v1.0.3', 'v1.0.4', 'v1.0.5',
  ],
  'v2.0.2': [
    'v2.0.0-rc1', 'v2.0.0-rc2', 'v2.0.0-rc3', 'v2.0.0-rc4',
    'v2.0.0-rc5', 'v2.0.0-rc6', '2.0.0-rc7', 'v2.0.0', 'v2.0.1',
  ],
  'v2.1.1': ['v2.1.0'],
  'v2.3.2': ['v2.3.0', 'v2.3.1'],
  'v2.4.4': ['v2.4.0', 'v2.4.1', 'v2.4.2', 'v2.4.3'],
};

// Pages moved within the maintained docs, as [old path, new path]. Each redirects in Current and
// Next once its old page no longer exists there, so a move made in Next only takes effect in
// Current when that Next is released. A new path may itself have moved; redirects follow the chain.
export const movedDocs = [
  ['analysis/revisit-modes', 'management/revisit-modes'],
  ['analysis/stage-management', 'management/stage-management'],
  ['analysis/data-management', 'management/data-management'],
  ['data-and-deployment/user-management', 'management/user-management'],
  ['data-and-deployment/lifecycle-of-revisit', 'management/study-lifecycle'],
  ['designing-studies/think-aloud', 'designing-studies/recording-audio'],
  // Designing Studies is grouped into subfolders (Next, from the release after v3.0.0).
  ['designing-studies/image-video-stimulus', 'designing-studies/components/image-video'],
  ['designing-studies/html-stimulus', 'designing-studies/components/html'],
  ['designing-studies/react-stimulus', 'designing-studies/components/react'],
  ['designing-studies/vega-stimulus', 'designing-studies/components/vega'],
  ['designing-studies/templating', 'designing-studies/components/templating'],
  ['designing-studies/plugin-libraries', 'designing-studies/components/libraries'],
  ['designing-studies/forms', 'designing-studies/responses/forms'],
  ['designing-studies/custom-form-elements', 'designing-studies/responses/custom-form-elements'],
  ['designing-studies/answers-trainings', 'designing-studies/responses/answers-trainings'],
  ['designing-studies/input-devices', 'designing-studies/responses/gamepad-input'],
  ['designing-studies/factors', 'designing-studies/sequences/factors'],
  ['designing-studies/global-variables', 'designing-studies/sequences/global-variables'],
  ['designing-studies/provenance-tracking', 'designing-studies/recording/provenance-tracking'],
  ['designing-studies/recording-audio', 'designing-studies/recording/recording-audio'],
  ['designing-studies/record-screen', 'designing-studies/recording/record-screen'],
  ['designing-studies/applying-style', 'designing-studies/appearance/applying-style'],
  ['designing-studies/device-restrictions', 'designing-studies/appearance/device-restrictions'],
  ['designing-studies/parser-errors', 'designing-studies/testing/parser-errors'],
  ['designing-studies/study-browser', 'designing-studies/testing/study-browser'],
  ['designing-studies/previewing-studies', 'designing-studies/testing/previewing-studies'],
];

export const movedDocRoutes = ['', 'next/'].flatMap(tree =>
  movedDocs.map(([from, to]) => [`/docs/${tree}${from}/`, `/docs/${tree}${to}/`]));

const versionRoots = Object.entries(retiredVersions).flatMap(([archive, versions]) =>
  versions.map(version => [version, archive]));

const redirects = [
  ...versionRoots.map(([version, archive]) => [`/docs/${version}/`, `/docs/${archive}/introduction/`]),
  ...betaTutorialVersions.flatMap(version => ['firebase-setup', 'deploying-to-static-website'].map(topic => [
    `/docs/${version}/tutorials/${topic}/`, `/docs/v1.0.6/data-and-deployment/${topic}/`,
  ])),
  ['/docs/', '/docs/introduction/'],
  ...movedDocRoutes,
  ['/docs/typedoc/interfaces/MatrixResponse/', '/docs/typedoc/type-aliases/MatrixResponse/'],
  ['/docs/typedoc/interfaces/Option/', '/docs/v2.4.4/typedoc/interfaces/Option/'],
  ['/docs/typedoc/interfaces/RankingResponse/', '/docs/typedoc/type-aliases/RankingResponse/'],
  // The beta Tutorials category covered deployment, Firebase setup, and dissemination.
  ['/docs/v1.0.0-beta6/category/tutorials/', '/docs/v1.0.6/data-and-deployment/'],
  // v2.0.1 still documented the old dashboard, including its time filter and exports.
  ['/docs/v2.0.1/analysis/dashboard/', '/docs/v1.0.6/analysis/dashboard/'],
  ['/testimonials/', '/adoption/'],
  ['/typedoc/interfaces/LongTextResponse.html', '/docs/v1.0.6/typedoc/interfaces/LongTextResponse/'],
  ['/typedoc/modules.html', '/docs/v1.0.6/typedoc/globals/'],
];

function redirectPage(target) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Page moved | ReVISit</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${target}">
  <noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
  <script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
</head>
<body><p>This page has moved. <a href="${target}">Continue to the new page</a>.</p></body>
</html>
`;
}

// GitHub Pages serves 404.html for deep links without a dedicated redirect file.
function redirectMissingRetiredPage(docsPath, versionMap) {
  if (!location.pathname.startsWith(docsPath)) return;

  const [version] = location.pathname.slice(docsPath.length).split('/');
  if (!Object.hasOwn(versionMap, version)) return;

  const target = docsPath + versionMap[version] + '/introduction/';
  location.replace(target + location.search + location.hash);
}

async function addRetiredVersionFallback(outDir, docsPath, archivedVersions) {
  const args = JSON.stringify([docsPath, Object.fromEntries(archivedVersions)]).replaceAll('<', '\\u003c');
  const script = `<script id="retired-docs-redirect">(${redirectMissingRetiredPage.toString()})(...${args})</script>`;

  const file = join(outDir, '404.html');
  const page = await readFile(file, 'utf8');
  if (!page.includes('<head>')) throw new Error('Cannot add retired docs redirects to 404.html');
  await writeFile(file, page.replace('<head>', () => '<head>' + script));
}

export default function legacyDocsRedirects() {
  return {
    name: 'legacy-docs-redirects',
    // GitHub Pages serves these HTML files directly, including old TypeDoc .html URLs.
    async postBuild({ baseUrl, outDir, routesPaths }) {
      const routes = new Set(routesPaths);
      const docsPath = baseUrl + 'docs/';
      const archivedVersions = versionRoots.filter(([version]) =>
        !routes.has(docsPath + version + '/introduction/'));
      const allRedirects = new Map(redirects);

      // Match same-path topics in the retained archive. Explicit redirects take precedence.
      for (const [version, archive] of archivedVersions) {
        const prefix = docsPath + archive + '/';
        for (const route of routes) {
          if (!route.startsWith(prefix)) continue;
          const source = `/docs/${version}/${route.slice(prefix.length)}`;
          if (!allRedirects.has(source)) allRedirects.set(source, '/' + route.slice(baseUrl.length));
        }
      }

      await Promise.all([...allRedirects].map(async ([from, to]) => {
        if (routes.has(baseUrl + from.slice(1))) return;

        // Follow a chain of moves to the page that exists in this build.
        let destination = to;
        const visited = new Set([from]);
        while (!routes.has(baseUrl + destination.slice(1)) && allRedirects.has(destination)
          && !visited.has(destination)) {
          visited.add(destination);
          destination = allRedirects.get(destination);
        }
        const target = baseUrl + destination.slice(1);
        if (!routes.has(target)) {
          throw new Error(`Legacy redirect ${from} targets a missing page: ${target}`);
        }

        const file = join(outDir, from.slice(1), from.endsWith('/') ? 'index.html' : '');
        await mkdir(dirname(file), { recursive: true });
        try {
          await writeFile(file, redirectPage(target), { flag: 'wx' });
        } catch (error) {
          if (error.code !== 'EEXIST') throw error;
        }
      }));
      await addRetiredVersionFallback(outDir, docsPath, archivedVersions);
    },
  };
}
