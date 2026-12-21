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

ReVISit supports [GitHub Flavored Markdown](https://github.github.com/gfm/), including tables, task lists, and strikethrough. You can also write HTML directly in a Markdown file.

## Images and Videos

Markdown files can include images, either with Markdown syntax or with an HTML `<img>` tag, which also lets you set the size. As with the component's `path`, image paths are relative to the `public` folder, so they include your study's folder:

```md title="public/study-name/assets/instructions.md"
![A brushed scatterplot](study-name/assets/brush.png)

<img src="study-name/assets/brush.png" width="auto" height="300px" />
```

This works well for instructions and tutorials that mix text and illustrations. When the image is the stimulus, use an [image component](./image-video.md#image-stimuli) instead: reVISit waits for the image to load before the trial counts as loaded, shows an error page if the file is missing, and lets you change the image per trial through its `path`.

You can also embed a video with an HTML `<video>` or `<iframe>` tag. Use a full URL for the video file: reVISit adds the study's base path only to image paths, so a relative video path can break once the study is deployed. When the video is the stimulus, or a training video that you want to force participants to watch, use a [video component](./image-video.md#video-stimuli) instead.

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

Links in a Markdown file open in the same tab, which takes participants out of the study. For links to an information sheet or privacy policy, use an HTML link that opens in a new tab:

```html
<a href="https://example.org/privacy" target="_blank">privacy policy</a>
```

## Asking Questions about the Text

For example, a short passage with a question in the sidebar:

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

## Styling

Use [`style` and `stylesheetPath`](../appearance/applying-style.md) to change how a Markdown component looks. To style every Markdown component in a study, use the `.markdown` class selector in a stylesheet. To style a single element, write it as HTML in the Markdown file, as in the Markdown version of the Stroop example in [Factors](../sequences/factors.md).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  referenceLinks={[
    {name: "MarkdownComponent", url: "../../../typedoc/interfaces/MarkdownComponent/"},
    {name: "Tutorial: Welcome and Consent Pages", url: "../../../tutorial/config.json/#step-2-show-a-welcome-page-with-a-markdown-component"}
  ]}
/>
