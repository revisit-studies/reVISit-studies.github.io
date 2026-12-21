# Configuring the Landing Page

The landing page is the list of studies at the root of your ReVISit deployment. Visitors can browse it without needing access to your study data. It can show:

- an optional **introduction** on the left, written in Markdown, that explains what this set of studies is about
- your studies as **cards**, arranged in **sections** with optional **groups** within them
- a **Contents** list on the right that links to every section and group

![The reVISit landing page with an introduction on the left, the Example Studies section with study cards in its Perception and Literacy group, and the Contents list on the right](./img/landing-page/landing-page.png)

You configure the landing page in `public/global.json` in your study repository. This file registers the studies in your deployment; it is separate from each individual Study Config. If you have not registered a study yet, follow [Registering the Study](../getting-started/your-first-study.md#registering-the-study).

## Study Cards

Each study appears as a card. The card shows:

- a preview image, if you set a [thumbnail](#adding-a-thumbnail), as a path relative to `public/` or an absolute URL
- the study's `title` and `description` from its `studyMetadata`; the description supports Markdown, including links
- a link to the study's source code, built from `VITE_REPO_URL` in your `.env` file
- icons for the study's [ReVISit modes](../management/revisit-modes.md), storage, and any audio, screen, or webcam recording
- the **Go to Study** and **Analyze & Manage** buttons
- the study's status and participant counts

The [Study Card](../analysis/study-card.md) page describes the card in detail.

### Adding a Thumbnail

By default, the card shows the reVISit logo. To show your own image, set `thumbnail` in the `studyMetadata` of the study's reVISit Spec, not in `global.json`:

```json title="public/my-study/config.json"
"studyMetadata": {
  "title": "My Study",
  "version": "pilot",
  "authors": ["The reVISit Team"],
  "date": "2026-01-01",
  "description": "A short description of the study.",
  "organizations": ["University of Utah"],
  "thumbnail": "my-study/assets/thumbnail.png"
}
```

The image is scaled to fit a short, wide area at the top of the card without cropping, so a small landscape image, such as a screenshot of your stimulus, works best.

## Adding an Introduction

Set `introductionPath` to a Markdown file, as a path relative to `public/` or an absolute URL. The landing page shows the document on the left and the study cards on the right. Without `introductionPath`, the study cards use the full width.

```json title="public/global.json"
"introductionPath": "introduction.md",
```

Use the introduction to welcome visitors, explain what the studies have in common, and say how to take part, for example by selecting **Go to Study**.

## Organizing Studies into Sections

Studies are shown in sections, one below the other. Each section has a heading that stays at the top of the page while you scroll through its studies, and the **Contents** list links to each section.

1. Add a top-level `tabs` array. Each entry defines a section. Give it a unique, non-blank `label`, and optionally a `description` to show below the heading. Descriptions support Markdown, including emphasis, links, and lists.
2. Add a `tab` property to each study entry in `configs` that you want to assign to a section. Its value must match the section's `label` exactly, including capitalization.
3. Keep each study's ID in `configsList`. This list determines which studies the landing page loads and their order within each section. The order of the `tabs` array determines the order of the sections.

### Grouping Studies within a Section

To divide a section further, add a `groups` array to its entry in `tabs`. Each group has a unique, non-blank `label` within its section and an optional Markdown `description`. Then add a `group` property to each study entry in `configs`, matching the group's `label` exactly. Groups appear in the order of the `groups` array, and the **Contents** list shows them indented below their section.

- In a section with groups, studies without a `group` appear in a final group called **Other**. To set the position or description of that group, define a group labeled `Other` yourself.
- Groups with no visible studies are hidden. Sections without `groups` show their studies without group headings.
- A study without a `tab` belongs to the **Studies** section, so its `group` must match a group defined on a section labeled `Studies`.

### Example

The following example uses studies included in the study repository. When adapting it, keep your existing study entries and replace the example study IDs and paths with your own. Each `path` is relative to `public/`.

```json title="public/global.json"
{
  "$schema": "https://raw.githubusercontent.com/revisit-studies/study/v3.1.0/src/parser/GlobalConfigSchema.json",
  "introductionPath": "introduction.md",
  "tabs": [
    {
      "label": "Example Studies",
      "description": "Full studies that demonstrate the capabilities of reVISit.",
      "groups": [
        {
          "label": "Stimuli",
          "description": "Ways to show participants something."
        },
        {
          "label": "Study Flow",
          "description": "Changing what participants see during the study."
        }
      ]
    }
  ],
  "configsList": ["demo-html", "demo-vega", "demo-dynamic", "demo-form-elements"],
  "configs": {
    "demo-html": {
      "path": "demo-html/config.json",
      "tab": "Example Studies",
      "group": "Stimuli"
    },
    "demo-vega": {
      "path": "demo-vega/config.json",
      "tab": "Example Studies",
      "group": "Stimuli"
    },
    "demo-dynamic": {
      "path": "demo-dynamic/config.json",
      "tab": "Example Studies",
      "group": "Study Flow"
    },
    "demo-form-elements": {
      "path": "demo-form-elements/config.json"
    }
  }
}
```

Save the file and open your landing page. You will see the introduction from `public/introduction.md` on the left. On the right, the **Example Studies** section shows the HTML and Vega studies in its **Stimuli** group and the dynamic-block study in its **Study Flow** group. The form elements study has no `tab`, so it appears in a **Studies** section below.

### Defaults and Section Names

- Studies without a `tab` appear in a section called **Studies**. ReVISit adds this section after your configured sections, unless you define a section labeled `Studies` yourself to set its position or description.
- If you omit `tabs` or use an empty array, leave out study `tab` assignments too. All studies then appear together under **Studies**.
- Sections with no visible studies are hidden. Assigning a hidden study to a section does not make that study visible.
- Sections labeled exactly `Tutorials` or `Tests` are hidden by default. Visitors can show them with **Show tutorials** and **Show tests** in the settings menu at the top right of the landing page. This choice is saved in their browser.
- A link with a `tab` URL parameter, such as `?tab=Example%20Studies`, scrolls to that section.

If you rename a section or group, update every matching `tab` or `group` value in `configs`. Blank or duplicate labels and assignments to undefined labels prevent `global.json` from loading.

## Show or Hide a Study

Use the analysis interface to change study visibility. Hide a study while it is collecting data if participants should not find it, or its other conditions, by removing part of the study URL. This setting is separate from section assignments and the [ReVISit Modes](../management/revisit-modes.md).

1. Open the analysis interface. If authentication is enabled, sign in as an administrator.
2. Choose your study from **Select Study**, then open **Manage**.
3. Under **Study visibility**, turn off **Show study on landing page**.
4. Return to the landing page to check that the study card is hidden. To restore it, return to **Manage** through the analysis interface and turn the switch on.

<img src={require('./img/landing-page/study-visibility.png').default} alt="Study visibility setting in the Manage tab with the Show study on landing page switch" width="600" />

Studies are shown by default. Turning this setting off hides the entire card for everyone, including signed-in administrators. If it was the last visible study in a section, that section disappears too.

Hiding a study only removes it from the landing page. Participants can still open its direct study link, and existing permissions still control access to analysis and management. Keep using [authentication](../management/user-management.md) to control access to study data.

With Firebase or Supabase configured, the visibility setting is saved in that backend. With local storage alone, it applies only in the browser where you changed it; it does not hide the study in other browsers.

## Show a Study without Sharing Its Data

Leave **Show study on landing page** on and turn **Share Data and Make Analytics Interface Public** off in the study's **Manage** tab.

For Firebase or Supabase, make this change while the study's cloud datastore is connected. When **Use local storage for new sessions** is enabled, the sharing switch changes only the browser's local setting; it does not disable cloud data sharing or change the cloud-backed landing-page card.

The study card remains visible with its description, status, mode icons, and **Go to Study** button. Participant-count badges, configuration warnings and errors, and the **Analyze & Manage** button are hidden. These landing-page display rules also apply to administrators.

<img src={require('../analysis/img/study-card/data-sharing-off.png').default} alt="Study card with data sharing off: no Participant counts or Analyze & Manage button, and Go to Study still available" width="420" />

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  referenceLinks={[
    {name: "GlobalConfig", url: "../../typedoc/interfaces/GlobalConfig/"},
    {name: "StudyMetadata", url: "../../typedoc/interfaces/StudyMetadata/"}
  ]}
/>
