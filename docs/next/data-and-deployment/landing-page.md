# Configuring the Landing Page

The landing page is the list of studies at the root of your ReVISit deployment. You can sort studies into tabs and groups, add descriptions, show an introduction, give each study a thumbnail, and choose which studies appear. Visitors can browse this list without needing access to your study data.

Each tab is shown as a section of the page with its own heading, one after another. When the page has more than one tab or group, a **Contents** list on the right links to each tab and group and highlights the section you are reading.

## Organize studies into tabs

Edit `public/global.json` in your study repository. This file registers the studies in your deployment; it is separate from each individual Study Config. If you have not registered a study yet, follow [Registering the Study](../getting-started/your-first-study.md#registering-the-study).

1. Add a top-level `tabs` array. Give each tab a unique, non-blank `label`. Add an optional `description` to display text below its heading. Descriptions support Markdown, including emphasis, links, and lists.
2. Add a `tab` property to each study entry in `configs` that you want to assign to a tab. Its value must match the tab's label exactly, including capitalization.
3. Keep each study's ID in `configsList`. This list determines which studies the landing page loads and their order within each tab. The order of the `tabs` array determines tab order.

The following complete example uses three studies included in the study repository. When adapting it, keep your existing study entries and replace the example study IDs and paths with your own. Each `path` is relative to `public/`.

```json title="public/global.json"
{
  "$schema": "https://raw.githubusercontent.com/revisit-studies/study/dev/src/parser/GlobalConfigSchema.json",
  "tabs": [
    {
      "label": "Demo Studies",
      "description": "Explore the **example visualizations**."
    },
    {
      "label": "Example Studies",
      "description": "Complete studies that replicate published experiments."
    }
  ],
  "configsList": ["demo-html", "example-cleveland", "demo-vega"],
  "configs": {
    "demo-html": {
      "path": "demo-html/config.json",
      "tab": "Demo Studies"
    },
    "example-cleveland": {
      "path": "example-cleveland/config.json",
      "tab": "Example Studies"
    },
    "demo-vega": {
      "path": "demo-vega/config.json"
    }
  }
}
```

Save the file and open your landing page. With these studies visible, you will see **Demo Studies**, **Example Studies**, and **Studies**, in that order. The HTML study appears in **Demo Studies**, the Cleveland study in **Example Studies**, and the Vega study in **Studies** because it has no `tab` assignment.

![Demo Studies, Example Studies, and Studies sections with the Demo Studies description and HTML study visible, and a Contents list on the right](./img/landing-page/configured-tabs.jpg)

To link to a tab, add `?tab=` and the tab's label to your landing page URL, for example `?tab=Example%20Studies`. The page scrolls to that tab's section.

### Defaults and tab names

- If you omit `tabs` or use an empty array, leave out study `tab` assignments too. The studies appear together under **Studies**.
- Studies without a `tab` assignment appear under **Studies**. ReVISit appends this tab after your configured tabs, unless you explicitly define a tab labeled `Studies` to set its position, description, or groups.
- Tabs with no visible studies are hidden. Assigning a hidden study to a tab does not make that study visible.
- Tabs labeled exactly `Tutorials` or `Tests` are hidden by default. Visitors can show them with **Show tutorials** and **Show tests** in the settings menu (the gear icon in the top bar) on the landing page. This choice is saved in the visitor's browser. Use a different label if a tab should always be shown.
- Study names do not determine their tabs. To preserve custom grouping when updating an older configuration, add explicit tab definitions and assignments.

If you rename a tab, update every matching `configs` entry's `tab` value. Blank or duplicate labels and assignments to undefined labels prevent `global.json` from loading. To place a study in the default **Studies** tab without defining that tab yourself, omit its `tab` property.

## Group studies within a tab

When a tab holds many studies, split it into groups. Each group has its own heading and appears in the **Contents** list under its tab.

1. Add a `groups` array to the tab. Give each group a `label` that is unique within that tab. Add an optional Markdown `description` to display text below the group heading.
2. Add a `group` property to each study entry in `configs` that you want to assign to a group. Its value must match a group label on that study's tab exactly.

This example is based on the `public/global.json` in the study repository:

```json title="public/global.json"
{
  "$schema": "https://raw.githubusercontent.com/revisit-studies/study/dev/src/parser/GlobalConfigSchema.json",
  "tabs": [
    {
      "label": "Example Studies",
      "description": "These are full studies that demonstrate the capabilities of the reVISit platform.",
      "groups": [
        {
          "label": "Perception and Literacy",
          "description": "Graphical perception experiments and literacy assessments."
        },
        {
          "label": "Interaction and Exploration",
          "description": "Studies of interactive selection and network exploration."
        }
      ]
    }
  ],
  "configsList": ["example-cleveland", "example-mvnv", "example-brush-interactions"],
  "configs": {
    "example-cleveland": {
      "path": "example-cleveland/config.json",
      "tab": "Example Studies",
      "group": "Perception and Literacy"
    },
    "example-mvnv": {
      "path": "example-mvnv/config.json",
      "tab": "Example Studies",
      "group": "Interaction and Exploration"
    },
    "example-brush-interactions": {
      "path": "example-brush-interactions/config.json",
      "tab": "Example Studies"
    }
  }
}
```

Groups appear in the order of the `groups` array. Within a group, studies keep their `configsList` order.

- Studies in a grouped tab without a `group` assignment appear in a trailing group named **Other**. In the example above, the brush interactions study appears under **Other**. To set the position or description of this group, define a group labeled `Other` yourself.
- Groups with no visible studies are hidden.
- Tabs without `groups` show their studies without group headings.
- Blank or duplicate group labels in a tab, and `group` values that don't match a group on the study's tab, prevent `global.json` from loading. If a study has no `tab`, its `group` must match a group on the **Studies** tab.

## Add an introduction

Use `introductionPath` to show a Markdown document that explains your set of studies, such as what the studies are for and how to take part. On wider screens, the introduction appears on the left of the page and the study cards on the right. On narrow screens, it appears above the studies.

1. Create a Markdown file in `public/`, such as `public/introduction.md`.
2. Add a top-level `introductionPath` to `public/global.json`. Use a path relative to `public/`, or an absolute URL.

```json title="public/global.json"
{
  "$schema": "https://raw.githubusercontent.com/revisit-studies/study/dev/src/parser/GlobalConfigSchema.json",
  "introductionPath": "introduction.md",
  "tabs": [...],
  "configsList": [...],
  "configs": {...}
}
```

```md title="public/introduction.md"
# Welcome to our studies

Pick a study on the right and select **Go to Study** to take it as a participant.
```

If the file can't be loaded, the landing page shows a message with the path it tried in place of the introduction. The studies still load.

The following screenshot shows the study repository's demo landing page with an introduction, groups, thumbnails, and the **Contents** list:

![Landing page with an introduction on the left, the Example Studies tab split into groups with study thumbnails in the middle, and the Contents list on the right](./img/landing-page/introduction-groups.jpg)

## Add a study thumbnail

Each study card shows an image at the top. By default, this is the reVISit logo. To show your own image, set `thumbnail` in the `studyMetadata` of the study's Study Config, not in `global.json`. Use a path relative to `public/`, or an absolute URL.

```json title="public/my-study/config.json"
{
  "studyMetadata": {
    "title": "My Study",
    "version": "pilot",
    "authors": ["The reVISit Team"],
    "date": "2026-01-01",
    "description": "A short description of the study.",
    "organizations": ["University of Utah"],
    "thumbnail": "my-study/assets/thumbnail.png"
  },
  ...
}
```

The image is scaled to fit a short, wide area at the top of the card without cropping, so a small landscape image, such as a screenshot of your stimulus, works best. See [Study Card](../analysis/study-card.md) for everything else the card shows.

## Show or hide a study

Use the analysis interface to change study visibility. This setting is separate from tab assignments and the [ReVISit Modes](../analysis/revisit-modes.md).

1. Open the analysis interface. If authentication is enabled, sign in as an administrator.
2. Choose your study from **Select Study**, then open **Manage**.
3. Under **Study visibility**, turn off **Show study on landing page**.
4. Return to the landing page to check that the study card is hidden. To restore it, return to **Manage** through the analysis interface and turn the switch on.

![Study visibility in the Manage tab with Show study on landing page turned off](./img/landing-page/study-visibility.jpg)

Studies are shown by default. Turning this setting off hides the entire card for everyone, including signed-in administrators. If it was the last visible study in a tab, that tab disappears too.

Hiding a study only removes it from the landing page. Participants can still open its direct study link, and existing permissions still control access to analysis and management. Keep using [authentication](./user-management.md) to control access to study data.

With Firebase or Supabase configured, the visibility setting is saved in that backend. With local storage alone, it applies only in the browser where you changed it; it does not hide the study in other browsers.

## Show a study without sharing its data

Leave **Show study on landing page** on and turn **Share Data and Make Analytics Interface Public** off in the study's **Manage** tab.

For Firebase or Supabase, make this change while the study's cloud datastore is connected. When **Use local storage for new sessions** is enabled, the sharing switch changes only the browser's local setting; it does not disable cloud data sharing or change the cloud-backed landing-page card.

The study card remains visible with its thumbnail, description, status, mode icons, and **Go to Study** button. Participant-count badges, configuration warnings and errors, and the **Analyze & Manage** button are hidden. These landing-page display rules also apply to administrators.

![Study card with data sharing off and Go to Study still available](../analysis/img/study-card/data-sharing-off.jpg)

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  referenceLinks={[
    {name: "GlobalConfig", url: "../../typedoc/interfaces/GlobalConfig/"}
  ]}
/>
