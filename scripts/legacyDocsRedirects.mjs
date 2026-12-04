import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

// Every retired prefix recorded in versions.json history has a retained archive.
const retiredVersions = {
  'v1.0.6': [
    '0.1.0',
    'v1.0.0-beta5', 'v1.0.0-beta6', 'v1.0.0-beta8', 'v1.0.0-beta10',
    'v1.0.0-beta11', 'v1.0.0-beta12', 'v1.0.0-beta13', 'v1.0.0-beta14',
    'v1.0.0-beta15', 'v1.0.0-beta16',
    'v1.0.0', 'v1.0.1', 'v1.0.2', 'v1.0.3', 'v1.0.4', 'v1.0.5',
  ],
  'v2.0.2': [
    'v2.0.0-rc1', 'v2.0.0-rc2', 'v2.0.0-rc3', 'v2.0.0-rc4',
    'v2.0.0-rc5', 'v2.0.0-rc6', '2.0.0-rc7', 'v2.0.0', 'v2.0.1',
  ],
  'v2.1.1': ['v2.1.0'],
  'v2.3.2': ['v2.3.0', 'v2.3.1'],
  'v2.4.3': ['v2.4.0', 'v2.4.1', 'v2.4.2'],
};

// These links keep the same topic in a retained snapshot. Only known paths are listed.
const versionRedirects = [
  ['v1.0.0-beta16', 'v1.0.6', ['data-and-deployment/deploying-to-static-website']],
  ['v1.0.0', 'v1.0.6', [
    'analysis/dashboard',
    'analysis/tableview',
    'getting-started/installation',
    'typedoc',
  ]],
  ['v1.0.1', 'v1.0.6', [
    'analysis/dashboard',
    'analysis/tableview',
  ]],
  ['v1.0.2', 'v1.0.6', [
    'data-and-deployment/prolific-integration',
    'introduction',
    'typedoc',
    'typedoc/interfaces/ImageComponent',
  ]],
  ['v1.0.4', 'v1.0.6', [
    'analysis/dashboard',
    'analysis/tableview',
    'data-and-deployment/firebase-setup',
    'introduction',
    'typedoc/interfaces/BaseResponse',
    'typedoc/interfaces/LikertResponse',
    'typedoc/interfaces/MarkdownComponent',
    'typedoc/interfaces/SliderResponse',
  ]],
  ['v2.0.0', 'v2.0.2', [
    'data-and-deployment/lifecycle-of-revisit',
    'data-and-deployment/prolific-integration',
    'introduction',
    'revisitpy/examples',
    'typedoc',
  ]],
  ['v2.0.1', 'v2.0.2', [
    'analysis/data-export',
    'designing-studies/provenance-tracking',
  ]],
  ['v2.1.0', 'v2.1.1', [
    'analysis/table',
    'typedoc/interfaces/Answer',
    'typedoc/interfaces/ReactComponent',
    'typedoc/interfaces/ShortTextResponse',
  ]],
  ['v2.4.1', 'v2.4.3', [
    'analysis/live-monitor',
    'designing-studies/plugin-libraries',
    'designing-studies/record-screen',
    'getting-started',
    'getting-started/your-first-study',
    'introduction',
    'libraries/sam',
    'typedoc/interfaces/BaseResponse',
    'typedoc/interfaces/CheckboxResponse',
    'typedoc/interfaces/ComponentBlock',
    'typedoc/interfaces/ImageComponent',
    'typedoc/interfaces/LongTextResponse',
    'typedoc/interfaces/ReactComponent',
    'typedoc/interfaces/SliderResponse',
    'typedoc/interfaces/StudyRules',
    'typedoc/interfaces/VegaComponentPath',
    'typedoc/interfaces/VideoComponent',
  ]],
];

const versionRoots = Object.entries(retiredVersions).flatMap(([archive, versions]) =>
  versions.map(version => [version, archive]));

const redirects = [
  ...versionRoots.map(([version, archive]) => [`/docs/${version}/`, `/docs/${archive}/introduction/`]),
  ...versionRedirects.flatMap(([from, to, topics]) => topics.map(topic => [
    `/docs/${from}/${topic}/`, `/docs/${to}/${topic}/`,
  ])),
  ['/docs/', '/docs/introduction/'],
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

        const target = baseUrl + to.slice(1);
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
