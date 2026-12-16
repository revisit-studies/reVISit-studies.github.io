Docs Tech Stack
- Docusaurus
- Vite

Purpose
This docs repo supports the ReVISit project. The docs are for users of our software, study designers. These study designers should be assumed to have some basic development knowledge (e.g. they know what JSON is and might have built a few websites, but they're not react experts).

The ReVISit project aims to create a robust platform for conducting and analyzing user studies focused on interactive data visualization tools. By leveraging modern web technologies and state management solutions, ReVISit provides researchers with the necessary tools to design, deploy, and evaluate visualization interfaces effectively.

The goal is to expand the scope of user studies to beyond the visualization community, making it easier for researchers from various fields to conduct studies on interactive data visualizations. This means we need state management that can handle complex interactions and data flows, as well as a user-friendly interface for both study designers and participants.

ReVISit Tech Stack
- Yarn
- React 18
- TypeScript
- Vite
- Mantine UI
- Firebase or Supabase as storage and database backends (.env selects the engine)

Verbiage
- "Study Designer": The individual who creates and configures the user study.
- "Participant": The user who takes part in the study.
- "Analyst": The individual who reviews and analyzes the data collected from the study, both in the platform and externally.
- "reVISit Spec": The configuration file that defines the parameters and settings of a user study. Use this name in the docs. "Study Config" is an accepted synonym, but prefer "reVISit Spec".

reVISit Specs
reVISit Specs are defined in JSON (or YAML) files with schemas. They specify various aspects of the study, including the visualization tools to be used, the tasks participants need to complete, and the data sources involved. You can find the full TypeScript definition of the reVISit Spec (`StudyConfig`) at https://raw.githubusercontent.com/revisit-studies/study/dev/src/parser/types.ts. Check the schema at the ref for the docs you are editing.

- Use the study release tag from `current-release.json` in ReVISit config schema URLs under `docs/current`. Use `dev` under `docs/next`. The release script pins promoted Next examples to the new release tag.
- Keep the existing historical schema pins in the reVISitPy examples. Run `yarn check:schemas` to verify the maintained examples.

How you should interact with this docs codebase
You should read docs related to features that you're adding Fore example, if we're adding anew component, read the docs for the other component types. You can run git commands but don't run them unless asked to. Don't interact with GitHub issues or pull requests directly. You should only ever write user facing documentation, we don't host any development/architectural documents in this repo.

GitHub Issues
When asked to add issues, always add them to the project "Roadmap". If no milestone is specified, put them on "Backlog". For example: `gh issue create --project Roadmap --milestone Backlog`.

Current and Next docs
- `docs/current` documents the latest study release. `docs/next` documents the study `dev` branch, including unreleased features. Each release archives `docs/current` into `versioned_docs/` and replaces it with `docs/next`.
- Document unreleased features only in `docs/next`.
- Apply every change to `docs/current` to the same file in `docs/next`, unless `dev` has removed or replaced that content. Otherwise the next release undoes the change. The `docs_drift.yml` workflow fails a pull request when a `docs/current` change is missing from `docs/next`; the `current-only` label skips it when that is intentional. The drift check treats the release-specific ReVISit schema refs in Current and Next as equivalent.
- `typedoc/` and `libraries/` in both trees are generated from the study repo, so don't edit them. Library pages come from each library's `config.json` in the study repo. The committed `docs/next` copies are stale placeholders that every build regenerates from study `dev`, so they are expected to differ from `docs/current`.
- Only edit `versioned_docs/` when asked to update an old release.

Typedoc
Typedoc is built from the app for every release and included as reference material so you don't need to add that to this repo. Assume it will be handled, but state your assumption.

Moving published docs pages
- When moving or renaming a published page, add an explicit redirect in `scripts/legacyDocsRedirects.mjs` in the same change. Preserve existing heading anchors where possible.
- Verify that the old Current URL still serves its page before promotion and redirects to the equivalent page after promotion. Check that existing deep links still reach the intended section.
- Keep existing links in the study repo when the redirect preserves their destination. Update a study link when it should point to a different page or section.

Retiring docs versions
- When removing a version from `versions.json`, update `scripts/legacyDocsRedirects.mjs` in the same PR. Record the retired version and its retained replacement, compare the old published routes with the replacement, and add explicit redirects for moved pages with verified equivalents. Update any existing redirects that point into the version being removed. Verify the version entry and representative deep links in production and preview builds.
