# Record Screen and Webcam

ReVISit provides built-in support for screen and webcam recording and playback, enabling both in-person and crowdsourced tracking studies. You can record the screen, the webcam, or both. Audio recording can also be enabled for Think Aloud studies.

## Turning on screen and webcam recording

Enable [Data Collection](../../management/revisit-modes.md#data-collection) in the study's **Manage** tab before testing or collecting screen recordings. When Data Collection is disabled, screen recording is disabled even if `recordScreen` is `true`.

You can enable recording by setting `recordScreen` and/or `recordWebcam` in your study config. Screen recording uses the [`screen-recording`](../../libraries/screen-recording.md) library. Webcam-only studies use the `webcam-recording` library and its `webcamRecordingPermission` component.

**Step 1: Enable recording in your study**

*A. Enabling recording throughout the study*

Set the `recordScreen` flag in the `uiConfig` section of your config file. You can optionally specify the FPS (frames per second) for screen recording.

```json title="public/study-name/config.json"
"uiConfig": {
    "recordScreen": true,
    "recordWebcam": true,
    "recordScreenFPS": 30
}
```

This enables screen and webcam recording throughout your study. The two flags are independent, so set only the one you need. You can also disable either recording type on individual components.

```json title="public/study-name/config.json"
"barchart": {
    "recordScreen": false,
    "recordWebcam": false
}
```

*B. Enabling recording on specific screens*

If you want to enable recording on certain screens, you can set the recording flags at the component level. Component settings override the global config.

```json title="public/study-name/config.json"
"barchart": {
    "recordScreen": true,
    "recordWebcam": true
}
```

**Step 2: Import the recording library**

For a study that records the screen, or both the screen and webcam, add `screen-recording` to `importedLibraries`. For a webcam-only study, add `webcam-recording` instead.

```json title="public/study-name/config.json"
"importedLibraries": [
    "screen-recording"
],
```

**Step 3: Add the recording permission page to your sequence**

For screen recording, insert `screenRecordingPermission` into your sequence, ideally after your introduction and consent components. This page also starts webcam capture when `recordWebcam` is enabled, and starts microphone capture when `recordAudio` is enabled.

```json title="public/study-name/config.json"
"sequence": {
    "order": "fixed",
    "components": ["introduction", "$screen-recording.components.screenRecordingPermission", "external_website", "barChart"]
}
```

For a webcam-only study, insert the webcam permission page instead:

```json title="public/study-name/config.json"
"sequence": {
    "order": "fixed",
    "components": ["introduction", "$webcam-recording.components.webcamRecordingPermission", "barChart"]
}
```

## Recording per stimulus

By default, enabled recording types continue for all tasks that follow the permission page. However, we recommend only recording tasks you plan to analyze, and disabling recording for components such as consent forms or introductions.

To disable recording for a component, set its `recordScreen` and/or `recordWebcam` flag to `false`:

```json title="public/example-brush-interactions/config.json"
"introduction": {
    "type": "markdown",
    "path": "example-brush-interactions/assets/introduction.md",
    "recordScreen": false,
    "recordWebcam": false,
    "response": [
        {
            "id": "prolificId",
            "prompt": "Please enter your Prolific ID",
            "location": "belowStimulus",
            "type": "shortText",
            "placeholder": "Prolific ID",
            "paramCapture": "PROLIFIC_PID"
        }
    ]
}
```

## Recording permissions

When Data Collection is enabled, participants receive browser permission requests for the devices the study records. The screen permission page includes screen and webcam previews when both are enabled. The webcam-only permission page includes a live webcam preview. If participants do not grant the required permissions, they will be stopped from continuing the study. You can find more information in the [reVISit libraries](../components/libraries.md).

Participants are asked to share the study tab. In Chromium-based browsers, the study tab is usually pre-selected by default. In other browsers, participants must manually select the correct tab, which is labeled _“RECORD THIS TAB.”_

Keep sharing until the study ends. ReVISit saves screen and webcam recordings separately and releases the devices when the study ends, including when the Participant times out or fails training.

The example below shows the permission page for a study that records both the screen and the webcam, with both previews active.

![Screen and webcam recording permission page with a screen preview, a webcam preview, and Continue enabled](./img/record-screen/screen-webcam-permission.png)

:::caution[Dynamic blocks]
If the only component that needs webcam or audio recording is created later inside a dynamic block, ReVISit may not request that device before the block starts. To avoid this, enable the recording at the study level or include a known recording component before the dynamic block.
:::

## If recording is missing or stops

Outside [Development Mode](../../management/revisit-modes.md#development-mode), and while Data Collection is enabled, participants can't continue a recorded task until every medium that task records is captured:

- If the screen share, webcam, or microphone is missing when a recorded task opens, for example after the participant reloads the page, a **Recording required** screen replaces the task. It names the missing device and offers a button to share the screen or turn on the webcam or microphone. The task appears once capture works.
- If a participant stops sharing their screen, or their webcam or microphone stops, during a task that was already being recorded, the study ends with a **Recording Stopped** screen.

In Development Mode, tasks are not blocked. The recording controls show a **Not recording** warning instead. While Data Collection is enabled, you can restart capture from the recording panel.

## Recording controls

While a study records, the header shows a recording button with one icon for each recorded medium. Selecting it opens a recording panel that participants can drag anywhere on the page. The panel shows live screen and webcam previews, the status of each medium, and buttons to restart a missing or failed capture. When a page doesn't record a medium that is still being captured, its icon is gray and crossed out, and the panel lists it as **Not recording**.

## Pausing recordings

Set `allowPauseRecording` to `true` in `uiConfig`, or on individual components, to add a **Pause all recordings** button to the recording panel:

```json title="public/study-name/config.json"
"uiConfig": {
    "recordScreen": true,
    "recordWebcam": true,
    "allowPauseRecording": true
}
```

The button pauses the screen, webcam, and microphone recordings together. While paused, the recordings keep running but capture black video frames and silent audio, so all recordings stay aligned. Recording resumes when the participant selects **Resume all recordings**, or automatically on the next component that does not allow pausing. See [Pausing recordings](./recording-audio.md#pausing-recordings) for details.

## Recording the entire screen

By default, participants share only the study tab. If your tasks involve more than the study tab, for example when participants switch to other applications, set `requireEntireScreen` to `true` in `uiConfig` to require participants to share an entire monitor:

```json title="public/study-name/config.json"
"uiConfig": {
  "recordScreen": true,
  "requireEntireScreen": true
}
```

`requireEntireScreen` applies to all screen-recorded components and requires `recordScreen: true`.

:::warning[Privacy]
An entire-screen recording captures everything on the participant's monitor, not just your study: other windows and applications, notifications, messages, and anything else that appears while a recorded task is open. Before using it:

- Explain in your consent form that the entire screen is recorded, and make sure your ethics approval covers it.
- Ask participants to close other applications and turn off notifications before they share their screen.
- Record only the components that need it, and set `recordScreen: false` on the others.
- Store, share, and delete the recordings according to your data protection plan.
:::

ReVISit checks what the participant shared before they can continue a recorded task:

- If the browser reports that an entire monitor was shared, the share is accepted.
- If the browser reports a window or tab, the share is rejected, and the participant must share again.
- Some browsers, such as Firefox, don't report what was shared. In that case, participants see a preview of their share and must confirm that it shows their entire monitor. If the preview's size differs from their display, they are asked to double-check.

When replaying a recording, reVISit shows whether the share was verified by the browser or confirmed by the participant. To allow only browsers that report what was shared, restrict browsers with [Device Restrictions](../appearance/device-restrictions.md#setting-browser-requirements).

If a participant reloads during a recorded task, they must share their monitor again, and confirm it again where the browser can't verify it.

## Downloading recordings

You can [download screen and webcam recordings](../../analysis/data-export.md#download-screen-and-webcam-recordings) from the analysis page. The same recording download control handles screen-only, webcam-only, and combined studies. When both are available, it downloads both video files.

Alternatively, you can use `gsutil` to download recorded videos in bulk. Navigate to your Firebase storage to find your appspot name, then run the relevant command:

```bash
gsutil -m cp -r gs://my-bucket/studyName/screenRecording .
gsutil -m cp -r gs://my-bucket/studyName/webcamRecording .
```

## Replaying recordings

In analysis, screen and webcam recordings are loaded separately and played together. When both are available, choose between side by side, picture in picture, and webcam on top. The selected layout applies only to the current analysis session.

If a recording won’t play, try the browser the Participant used. For studies hosted on Firebase, you can also [enable automatic conversion](../../data-and-deployment/firebase/setup.md#screen-recording-conversion) before collecting data.

## Screen recording with Think Aloud (audio recording)

ReVISit also supports [Think Aloud](./recording-audio.md) protocols alongside screen recording. To enable this, set `recordAudio` in the `uiConfig`:

```json title="public/study-name/config.json"
"uiConfig": {
    "recordScreen": true,
    "recordAudio": true
}
```

When both screen and audio recording are enabled, the permissions page will include a microphone check.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    demoLinks={[
        {name: "Screen and Webcam Recording Demo", url: "https://revisit.dev/study/library-screen-recording"},
        {name: "Webcam-only Recording Demo", url: "https://revisit.dev/study/library-webcam-recording"},
        {name: "Entire Screen Recording Demo", url: "https://revisit.dev/study/demo-entire-screen-recording"},
        {name: "Audio, Screen, and Webcam Recording Demo", url: "https://revisit.dev/study/demo-screen-recording"}
    ]}
    codeLinks={[
        {name: "Screen and Webcam Recording Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-screen-recording"},
        {name: "Webcam-only Recording Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-webcam-recording"},
        {name: "Entire Screen Recording Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-entire-screen-recording"},
        {name: "Audio, Screen, and Webcam Recording Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-screen-recording"}
    ]}
    referenceLinks={[
        {name: "Screen Recording Library", url: "../../../libraries/screen-recording/"},
        {name: "ReVISit Libraries", url: "../../components/libraries"},
        {name: "Downloading recordings", url: "../../../analysis/data-export/#download-screen-and-webcam-recordings"},
        {name: "Recording Audio", url: "../recording-audio"}
    ]}
/>
