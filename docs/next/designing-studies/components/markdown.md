# Markdown

Markdown components show text written in a Markdown file. Use them for welcome pages, consent forms, instructions, debriefs, and any task where the stimulus is text. Like other components, a Markdown component can have [responses](../responses/forms.md), so you can ask questions about the text.

## Adding a Markdown Component

A Markdown component has the type `markdown` and a `path` to a `.md` file. The path is relative to the `public` folder.

```json title="public/study-name/config.json"
"components": {
  "welcome": {
    "type": "markdown",
    "path": "study-name/assets/welcome.md",
    "response": []
  }
}
```

```md title="public/study-name/assets/welcome.md"
# Welcome

Thank you for taking part in our study. It takes about **10 minutes** to complete.
```

The `response` list is required. Leave it empty when the page only shows text.

## Consent Pages

For a consent page, change the label of the next button with `nextButtonText`, so that moving on is an explicit agreement:

```json title="public/study-name/config.json"
"consent": {
  "type": "markdown",
  "path": "study-name/assets/consent.md",
  "nextButtonText": "I agree",
  "response": []
}
```

## Asking Questions about the Text

Add [form elements](../responses/forms.md) to `response` to collect answers. This example shows a short passage with a question in the sidebar:

```json title="public/study-name/config.json"
"reading-task": {
  "type": "markdown",
  "path": "study-name/assets/passage.md",
  "response": [
    {
      "id": "summary",
      "prompt": "Summarize the passage in one sentence.",
      "location": "sidebar",
      "type": "shortText"
    }
  ]
}
```

## Changing Content per Trial

Markdown files support [templating](./templating.md). Placeholders such as `{{country}}` in the file are replaced with values from the component's `parameters`, so one file can serve many trials. The `path` can be templated too, for example to load a different file per condition.

HTML written directly in a Markdown file renders as HTML. This is useful for styling a single element, as in the Markdown version of the Stroop example in [Factors](../sequences/factors.md).

## Styling

Use [`style` and `stylesheetPath`](../appearance/applying-style.md) to change how a Markdown component looks. To style every Markdown component in a study, use the `.markdown` class selector in a stylesheet.

## Help Text

Help text that participants open with the **Help** button is also written in Markdown. See [Help Text](./help-text.md).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  referenceLinks={[
    {name: "MarkdownComponent", url: "../../../typedoc/interfaces/MarkdownComponent/"},
    {name: "Tutorial: Welcome and Consent Pages", url: "../../../tutorial/config.json/"}
  ]}
/>
