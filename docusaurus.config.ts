import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import currentRelease from "./current-release.json";
import archivedVersions from "./versions.json";

const baseUrl = process.env.BASE_URL || "/";
const isPreviewBuild = baseUrl !== "/";

// Only the current release should be indexed; archived and Next docs duplicate it.
const archivedVersionOptions = Object.fromEntries(
  archivedVersions.map((version) => [version, { noIndex: true }]),
);

const config: Config = {
  title: "ReVISit",
  tagline: "reVISit: Reproducible and Powerful Visualization User Studies",
  favicon: "img/logos/favicon.svg",
  // Fallbacks for the SVG favicon: favicon.ico for browsers without SVG favicon
  // support (e.g. Safari), apple-touch-icon for iOS home screens, and a web
  // manifest with 192/512 icons for Android and installed web apps.
  headTags: [
    { tagName: "link", attributes: { rel: "icon", href: `${baseUrl}favicon.ico`, sizes: "32x32" } },
    { tagName: "link", attributes: { rel: "apple-touch-icon", href: `${baseUrl}apple-touch-icon.png` } },
    { tagName: "link", attributes: { rel: "manifest", href: `${baseUrl}site.webmanifest` } },
  ],

  url: "https://revisit.dev",
  baseUrl,
  trailingSlash: true,
  noIndex: isPreviewBuild,

  organizationName: "University of Utah", // Usually your GitHub org/user name.
  projectName: "ReVISit", // Usually your repo name.

  onBrokenLinks: isPreviewBuild ? "warn" : "throw",
  onBrokenAnchors: "ignore",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
    // future.v4 disables MDX v1 compat by default, but our docs (including the
    // generated library pages) still use HTML comments, so keep that one on.
    mdx1Compat: {
      comments: true,
    },
  },

  future: {
    v4: true, // opt-in for Docusaurus v4 planned changes
    faster: true, // turns Docusaurus Faster on globally
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          path: "docs/current",
          sidebarPath: "./sidebars.current.ts",
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          editUrl: ({ versionDocsDirPath, docPath }) => {
            if (docPath.startsWith("typedoc/")) {
              return undefined;
            }
            return `https://github.com/revisit-studies/reVISit-studies.github.io/edit/main/${versionDocsDirPath}/${docPath}`;
          },
          lastVersion: "current",
          includeCurrentVersion: true,
          versions: {
            current: { label: currentRelease.version, path: "", banner: "none" },
            ...archivedVersionOptions,
          },
        },
        blog: {
          editUrl:
            "https://github.com/revisit-studies/reVISit-studies.github.io/edit/main/",
        },
        sitemap: {
          lastmod: "date",
          ignorePatterns: [
            "/docs/next/**",
            ...archivedVersions.map((version) => `/docs/${version}/**`),
          ],
        },

        theme: {
          customCss: "./src/css/custom.css",
        },
        gtag: {
          trackingID: "G-FLX70EGV5P",
          anonymizeIP: true,
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    "./scripts/legacyDocsRedirects.mjs",
    ["@docusaurus/plugin-content-docs", {
      id: "next",
      path: "docs/next",
      routeBasePath: "docs/next",
      sidebarPath: "./sidebars.next.ts",
      versions: { current: { label: "Next", path: "", banner: "unreleased", noIndex: true } },
      editUrl: ({ docPath }) => docPath.startsWith("typedoc/") ? undefined
        : `https://github.com/revisit-studies/reVISit-studies.github.io/edit/main/docs/next/${docPath}`,
    }],
  ],

  themeConfig: {
    announcementBar: {
      // Update the id and content for each new announcement to ensure it is shown to users who have dismissed previous announcements
      id: "version_3.0",
      content:
        'We released a new version of reVISit! <a href="/blog/2026/12/10/release-3.0/">Read all about reVISit v3.0!</a> &#127881; ',
      backgroundColor: "#f05a30",
      textColor: "#ffffff",
      isCloseable: true,
    },
    algolia: {
      // The application ID provided by Algolia
      appId: "CE7T3Q5S25",

      // Public API key: it is safe to commit it
      apiKey: "0e172022221452330a1cf49f25f6ebc6",

      indexName: "revisit-docusaurus",

      // Ensures that search is based on version
      contextualSearch: true,

      // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
      // externalUrlRegex: 'external\\.com|domain\\.com',

      // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
      // replaceSearchResultPathname: {
      //   from: '/docs/', // or as RegExp: /\/docs\//
      //   to: '/',
      // },

      // Optional: Algolia search parameters
      searchParameters: {},

      // Optional: path for search page that enabled by default (`false` to disable it)
      searchPagePath: "search",

      // Optional: whether the insights feature is enabled or not on Docsearch (`false` by default)
      insights: false,

      // ... other Algolia params
    },
    // Small square logo as the default link preview (summary card). Blog posts
    // that set `image:` in their front matter get a large card instead; see
    // src/theme/BlogPostPage/Metadata.
    image: "img/logos/social-card.png",
    metadata: [{ name: "twitter:card", content: "summary" }],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "ReVISit",
      logo: {
        alt: "ReVISit Logo",
        src: "img/logos/revisitLogoThumbnail-dotted-light.svg",
        srcDark: "img/logos/revisitLogoThumbnail-dotted-dark.svg",
      },
      items: [
        {
          type: "custom-docSidebar",
          sidebarId: "docs",
          position: "left",
          label: "Documentation",
        },
        {
          type: "custom-docSidebar",
          sidebarId: "reference",
          position: "left",
          label: "Reference",
        },
        { to: "/about", label: "About", position: "left" },
        { to: "/blog", label: "Blog", position: "left" },
        { to: "/community", label: "Community", position: "left" },
        {
          to: "/adoption",
          label: "Adoption",
          position: "left",
        },
        {
          type: "custom-docsVersions",
          position: "right",
        },
        {
          href: "https://github.com/revisit-studies/study",
          label: "GitHub",
          position: "right",
        },
        {
          type: "custom-versionedLink",
          href: "https://revisit.dev/study/",
          label: "Demo",
          position: "right",
        },
        {
          href: "https://revisit.dev/replication-studies/",
          label: "Examples",
          position: "right",
        },
      ],
    },
    footer: {
      style: "light",
      links: [
        {
          html: `
            <div class="footer-wrapper row">
              <a class="col " target="_blank" href="https://vdl.sci.utah.edu/">
                <img alt="Visualization Design Lab" src="/img/logos/vdl-logo-light.svg" class='logo light-theme-display-component'/>
                <img alt="Visualization Design Lab" src="/img/logos/vdl-logo-dark.svg" class='logo dark-theme-display-component'/>
              </a>
              <a class="col " target="_blank" href="https://www.mcnutt.in/#/lab">
                <img alt="HAVOC: Human And Visualization Oriented Computing Lab" src="/img/logos/havoc-logo-light.png" class='logo light-theme-display-component'/>
                <img alt="HAVOC: Human And Visualization Oriented Computing Lab" src="/img/logos/havoc-logo-dark.png" class='logo dark-theme-display-component'/>
              </a>
              <a class="col " target="_blank" href="https://sci.utah.edu/">
                <img alt="Scientific Computing and Imaging Institute" src="/img/logos/sci-logo-light.svg" class='logo light-theme-display-component'/>
                <img alt="Scientific Computing and Imaging Institute" src="/img/logos/sci-logo-dark.svg" class='logo dark-theme-display-component'/>
              </a>
              <a class="col " target="_blank" href="https://www.cs.utah.edu/">
                <img alt="University of Utah School of Computing" src="/img/logos/ULogo-light.svg" class='logo light-theme-display-component'/>
                <img alt="University of Utah School of Computing" src="/img/logos/ULogo-dark.svg" class='logo dark-theme-display-component'/>
              </a>              
                  <a class="col " target="_blank" href="https://www.tugraz.at/">
                  <img alt="Graz University of Technology" src="/img/logos/tug_logo.svg" class='logo light-theme-display-component'/>
                  <img alt="Graz University of Technology" src="/img/logos/tug_logo_dark_background.svg" class='logo dark-theme-display-component'/>       
              </a>
              <a class="col " target="_blank" href="http://web.cs.wpi.edu/~ltharrison/">
                <img alt="VIEW Lab, Worcester Polytechnic Institute" src="/img/logos/view-logo-light.svg" class='logo light-theme-display-component'/>
                <img alt="VIEW Lab, Worcester Polytechnic Institute" src="/img/logos/view-logo-dark.svg" class='logo dark-theme-display-component'/>
              </a>
              <a class="col " target="_blank" href="https://www.wpi.edu/">
                <img alt="Worcester Polytechnic Institute" src="/img/logos/wpi.png" class='logo'/>
              </a>
              <a class="col " target="_blank" href="https://www.nsf.gov/">
                <img alt="U.S. National Science Foundation" src="/img/logos/nsf.png" class='logo'/>
              </a>
            </div>
          `,
        },
      ],
      copyright: `Copyright © 2022-${new Date().getFullYear()}. The reVISit team. Last updated on ${new Date().toISOString().split("T")[0]}. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["bash", "typescript", "r"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
