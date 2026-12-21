# Images and Videos

Image and video components show a picture, a chart exported as an image, or a video, usually as the stimulus of a trial.

## Image Stimuli

An image component has the type `image` and a `path` to the image file. Like other paths, it's relative to the `public` folder. You can also use a full URL, or a [templated path](./templating.md) to show a different image in each trial.

```json title="public/demo-image/config.json"
"components": {
  "dotplot-low": {
    "type": "image",
    "path": "demo-image/assets/uncertainty-1.png",
    "instruction": "Will you issue blankets to the alpacas?",
    "style": {
      "width": "800px"
    },
    "nextButtonLocation": "sidebar",
    "response": [
      {
        "id": "answer",
        "prompt": "Answer:",
        "location": "sidebar",
        "type": "radio",
        "options": [
          "Yes",
          "No"
        ]
      }
    ]
  }
}
```

![The Images as Stimuli demo with a dot plot of forecasted night-time lows and the Yes/No question in the sidebar](./img/image-stimulus.png)

The image appears in the main area, with the question in the sidebar. [`style`](../appearance/applying-style.md) sets the image's width; it accepts any CSS properties.

## Video Stimuli

### Video Files

A video component has the type `video` and a `path` to the video file, relative to the `public` folder:

```json title="public/demo-video/config.json"
"components": {
  "internal": {
    "type": "video",
    "path": "demo-video/assets/upset-clip.mp4",
    "forceCompletion": true,
    "response": []
  }
}
```

![The Video as a Stimulus demo showing the UpSet clip with video controls and the Next button](./img/video-stimulus.png)

Use MP4 files. We recommend hosting video files with your study rather than on YouTube or Vimeo: participants see no ads or recommendations, no third party tracks them, and the video behaves the same during development and in the deployed study.

If an image or video file is missing, reVISit shows a **404** message and keeps **Next** disabled. See [Missing Stimulus Files](../testing/missing-stimulus-files.md).

### Requiring Participants to Watch the Video

Set `forceCompletion` to `true` when participants must watch the whole video before they can continue, for example a training video or a video they answer questions about. It defaults to `false`.

When `forceCompletion` is `true`, a participant who selects **Next** before playback finishes stays on the component and sees: “Please finish the video to continue.” The timeline is hidden unless you set `withTimeline` to `true`, so participants can't skip to the end.

### YouTube and Vimeo

To show a YouTube or Vimeo video, use its link as the `path`:

```json title="public/demo-video/config.json"
"components": {
  "external": {
    "type": "video",
    "path": "https://www.youtube.com/watch?v=icPHcK_cCF4",
    "forceCompletion": false,
    "withTimeline": true,
    "response": []
  }
}
```

![A YouTube countdown video in the Video as a Stimulus demo, with a timeline below the video](./img/youtube-stimulus.png)

In this example, the participant doesn't have to watch the whole video, and `withTimeline` adds a timeline so they can skip to any part of it.

:::note[Vimeo can appear blank during local development]
Because of a [known plyr-react issue](https://github.com/chintan9/plyr-react/issues/1253), Vimeo videos may stay blank when you run reVISit locally. Deployed studies aren't affected, so check Vimeo videos in a production build before looking for an error in your reVISit Spec.
:::

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "Image Demo", url: "https://revisit.dev/study/demo-image/"},
    {name: "Video Demo", url: "https://revisit.dev/study/demo-video/"}
  ]}
  codeLinks={[
    {name: "Image Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-image"},
    {name: "Video Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-video"}
  ]}
  referenceLinks={[
    {name: "ImageComponent", url: "../../../typedoc/interfaces/ImageComponent/"},
    {name: "VideoComponent", url: "../../../typedoc/interfaces/VideoComponent/"}
  ]}
/>
