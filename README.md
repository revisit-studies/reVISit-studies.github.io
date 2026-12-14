# ReVISit Documentation

Hello! You've stumbled across the code for the reVISit documentation. The documentation is hosted at [revisit.dev](https://revisit.dev/), and it's a great place to learn more about the project, how to use it, and how to contribute.

If you're working on the project, you might find the following information useful:

### Contributing

This site is built using [Docusaurus](https://docusaurus.io/). You can view all necessary documentation for working on this site there. Please make sure that you are creating a separate branch and making a pull request to the `main` branch when working on this site.

### Running the Documentation Locally

Run the following commands to install the dependencies and serve the documentation locally:

```bash
yarn
yarn serve
```

`yarn serve` (or its alias `yarn start`) runs the Docusaurus development server, which reloads the page whenever you edit a doc or blog post.

To check the production build instead, run `yarn serve:build`. It builds the site and then serves the static output, so it does not pick up later edits.

The documentation will be available at [http://localhost:3000](http://localhost:3000).

### Building and Deploying the Documentation

The documentation is built and deployed automatically by GitHub Actions. When you push to the `main` branch, the documentation will be built and deployed to the `gh-pages` branch. See the `.github/workflows/deploy.yml` file for more information.

In addition to pushes from the `main` branch in this repo, the documentation is also built and deployed when a new version of the `revisit-studies` repo is released. This is triggered by a workflow dispatch event from the `revisit-studies` repo. See the `.github/workflows/deploy_website.yaml` file in the `revisit-studies` repo for more information. In theory, this workflow dispatch only happens when there is a new version of the `revisit-studies` repo, which happens on PR from `dev` to `main` in the `revisit-studies` repo.

### Current and Next Documentation

The docs are kept in two trees:

| Folder | Documents | Published at |
| --- | --- | --- |
| `docs/current` | The latest study release (the version in `current-release.json`) | `/docs/...` |
| `docs/next` | The study `dev` branch, including unreleased features | `/docs/next/...` (with an “unreleased” banner) |
| `versioned_docs/` | Older releases | `/docs/<version>/...` |

Each tree has its own sidebar: `sidebars.current.ts` and `sidebars.next.ts`.

### Writing Documentation

* **Documenting a new feature that is not released yet?** Edit `docs/next` only.
* **Fixing or improving docs for something already released?** Make the change in `docs/current` *and* in the same file in `docs/next`. When a release happens, `docs/next` replaces `docs/current`, so a change made only in `docs/current` is lost. The exception is content that `dev` has already removed or replaced; in that case, change `docs/current` only.
* **Updating an old release?** Only edit `versioned_docs/` if you specifically need to change an old version.

The **Check Current and Next docs** workflow (`.github/workflows/docs_drift.yml`) fails a pull request if a change to `docs/current` is missing from `docs/next`. If the change really should only go into `docs/current`, add the `current-only` label to the pull request to skip the check.

A few more rules:

* **Schema URLs.** ReVISit config examples link to the study config schema. In `docs/current`, use the release tag from `current-release.json` (for example `.../study/v3.0.0/...`). In `docs/next`, use `dev`. The drift check treats these two refs as equivalent. Run `yarn check:schemas` to verify the links.
* **Generated folders.** Don't edit `typedoc/` or `libraries/` in either tree. They are generated from the study repo. The copies in `docs/next` are placeholders that every build regenerates from study `dev`, so they are expected to differ from `docs/current`.

### Our Versioning System

When a new version of the study repo is released, the **Promote documentation release** workflow (`.github/workflows/new_version.yml`) runs. It can also be started manually with a release tag. It:

1. Archives `docs/current` into `versioned_docs/` under the previous release's version.
2. Replaces `docs/current` with `docs/next` and pins the `dev` schema URLs to the new release tag.
3. Updates `current-release.json` and `versions.json`.
4. Regenerates the reference docs, validates the site, and commits the result to `main`.

`docs/next` stays in place after a release and continues to track study `dev`.

When you remove an old version from `versions.json`, also update `scripts/legacyDocsRedirects.mjs` in the same pull request so that links to the retired version redirect to an equivalent page in a version that is kept.

### Typesetting Conventions

* Use [Admonitions](https://docusaurus.io/docs/markdown-features/admonitions) for info, tip, warning, etc. For example, a tip would look like this in Markdown:
```
:::warning

Some **content** with _Markdown_ `syntax`. Check [this `api`](#).

:::
```
* Use opening and closing double quotes “ ” when you want to use quotes.
    * “ opening - is Option + [ on Mac
    * ” closing - is Option + Shift + [ on Mac.
    * Don't use code-style quotes ". Don't use single quotes at all.
* Use code highlighting whenever you're mentioning something that's code, like a `function_name()`.
* Use dashes properly:
    * em-dash: — use instead of comma; use sparingly. [Option + Shift + Dash (-) on Mac]
    * en-dash: – use for number ranges, 2–3 items. [Option + Dash (-) on Mac]
    * hyphen: - use for hyphenation

**Custom Structured Links Component:**

We can add a "structured links" component to any of our Markdown files like so:

```markdown
import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "Vega Demo", url: "https://revisit.dev/study/demo-vega/"}
  ]}
  codeLinks={[
    {name: "Vega Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-vega"}
  ]}
  referenceLinks={[
    {name: "Vega", url: "https://vega.github.io/vega/"},
    {name: "Vega-Lite", url: "https://vega.github.io/vega-lite/"},
    {name: "Vega Component Config", url: "../../typedoc/interfaces/VegaComponentConfig/"},
    {name: "Vega Component Path", url: "../../typedoc/interfaces/VegaComponentPath/"}
  ]}
/>
```

The "demoLink" is a static path and will appear as "Live Demo". The "codeLink" is also static and will appear as "Demo Code". The reference links is a list with the associated displayed names (the "name" key) and the associated URL ( the "url" key).

Note that this wil _only_ render when we have the right-hand sidebar in the markdown file which appears when we have separated headers to navigate.

## Adoption

If you use reVISit in a paper, please open a pull request that updates `static/adoption.bib` or [file an issue](https://github.com/revisit-studies/reVISit-studies.github.io/issues/new/choose).

If you are not comfortable with pull requests, email us at contact@revisit.dev and we can help add your study.
