import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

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

const redirects = [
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

export default function legacyDocsRedirects() {
  return {
    name: 'legacy-docs-redirects',
    // GitHub Pages serves these HTML files directly, including old TypeDoc .html URLs.
    async postBuild({ baseUrl, outDir, routesPaths }) {
      const routes = new Set(routesPaths);

      await Promise.all(redirects.map(async ([from, to]) => {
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
    },
  };
}
