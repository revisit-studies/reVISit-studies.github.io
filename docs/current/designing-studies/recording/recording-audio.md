# Recording Audio

ReVISit has integrated audio recording and audio playback for conducting in-person or crowdsourced think-aloud studies. Audio recording works with Firebase, Supabase, and local storage. With local storage, recordings remain in the participant's browser.

## Turning on audio recording

Enable [Data Collection](../../management/revisit-modes.md#data-collection) in the study's **Manage** tab before testing or collecting audio recordings. When Data Collection is disabled, audio recording is disabled even if `recordAudio` is `true`.

Turning on audio recording for your entire study can be done by setting the `recordAudio` flag in the `uiConfig` section of your config file.

```json title="public/study-name/config.json"
"uiConfig": {
    "recordAudio": true
}
```

By default, this will record audio for every task in the study. However, we recommend only recording audio for tasks which you plan on later analyzing, and turning it off for tasks such as consent forms and introductions. Each component can turn off audio for that component by setting the `recordAudio` flag within the component to false, as shown below.

```json title="public/example-brush-interactions/config.json"
"introduction": {
    "type": "markdown",
    "path": "example-brush-interactions/assets/introduction.md",
    "recordAudio": false,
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
},
```

When Data Collection is enabled, audio is recorded via browser, and participants will receive a permissions request from their browser to access their microphone. Outside [Development Mode](../../management/revisit-modes.md#development-mode), participants can't complete a task that records audio until its recording has started:

- While the browser's permission prompt is open, the task's Next button and auto-advance wait for the recording, and task time limits are paused.
- If the microphone is blocked, missing, busy, or disconnected during the task, a **Microphone required** dialog covers the task. It explains the cause, for example how to allow the microphone from the icon next to the address bar, and offers **Try again**. The participant's progress on the task is kept, and they continue where they left off once the microphone works.
- If a participant reloads the page on an audio task, the recording starts again once the browser allows the microphone.

<img src={require('./img/recording-audio/microphone-required.png').default} alt="Microphone required dialog asking the Participant to close other apps using the microphone and select Try again." width="440" />

In studies that also record the screen or webcam, the microphone is requested on the recording permission page instead. See [Record Screen and Webcam](./record-screen.md#if-recording-is-missing-or-stops) for how those studies handle a missing or stopped microphone.

In Development Mode, tasks are not blocked. Instead, the recording controls in the header show a **Not recording** warning, and you can retry the microphone from there.

To check that participants have a working microphone before the study begins, add the [`mic-check`](../../libraries/mic-check.md) library, which requires participants to have a functioning microphone to continue the study when Data Collection is enabled. You can find more information in the [reVISit libraries](../components/libraries.md).

:::info
If you are using Firebase and want automatic transcripts for Think Aloud studies, you must also install the [Google Cloud Speech-to-Text extension](https://extensions.dev/extensions/googlecloud/speech-to-text) in your Firebase project. Once configured, it will automatically transcribe uploaded audio files.
:::

## Recording controls

While a study records, the header shows a recording button with one icon for each medium the study records (screen, webcam, and microphone) and a live waveform while audio is recorded. Selecting the button opens a recording panel that participants can drag anywhere on the page. The panel shows the status of each medium, such as **Recording**, **Paused**, **Muted**, **Waiting**, or **Error**, and offers buttons such as **Try again** to fix a missing or failed recording.

Once a participant has granted microphone access, pages that don't record audio show a gray, crossed-out microphone icon, and the panel lists the microphone as **Not recording**. This makes it clear to participants when they are not being recorded.

## Pausing recordings

Set `allowPauseRecording` to `true` to let participants pause and resume recording, for example when they need to step away. You can set it in `uiConfig` for the whole study or on individual components, where it overrides the study setting.

```json title="public/study-name/config.json"
"uiConfig": {
    "recordAudio": true,
    "allowPauseRecording": true
}
```

Participants pause from the recording panel with **Pause all recordings**, which pauses every active recording at once: screen, webcam, and microphone. While paused, the recordings keep running but capture black video frames and silent audio, so the recordings stay aligned with the task timeline. If recording stays paused, a reminder appears after a few seconds that points to **Resume all recordings**.

<img src={require('./img/recording-audio/recording-paused.png').default} alt="The recording panel, opened from the header, reads Recording paused. It lists Screen and Webcam as Not recording and Microphone as Paused, above a red Resume all recordings button." width="414" />

Recording stays paused while a dynamic block chooses the next task. It resumes automatically if that task disallows pausing. You can see pauses in [Participant Replay](../../analysis/participant-replay.md#paused-and-muted-recordings) and in the task’s `recording` window events.

:::caution
Paused intervals contain no audio or video. Tell participants in your instructions when they may pause, and consider turning off `allowPauseRecording` on the tasks you need to analyze.
:::

## Click-to-record

The `clickToRecord` option enables a **Hold to talk** button in the header instead of continuous recording. When enabled, audio is muted by default and is recorded only while the button is held. If a participant speaks while muted, the button blinks and a notification reminds them to press and hold it. While recordings are paused, the **Hold to talk** button is disabled. You can set `"clickToRecord": true` in `uiConfig` for the whole study or at the individual component level.

When `clickToRecord` is `false` (the default), audio is recorded continuously on components where audio recording is enabled, and participants can't mute the microphone. To let participants stop recording temporarily, enable `allowPauseRecording`.

![Click to record](./img/recording-audio/click-to-record.png)

## Downloading audio

Listen to a task in [Participant Replay](../../analysis/participant-replay.md) or [download recordings](../../analysis/data-export.md) from **Participant View**.

:::caution[Interrupted audio]
If a microphone disconnects during an audio-only task, **Try again** can start a separate clip. Replay, transcripts, and downloads may include only the first clip. Check the study’s audio storage for additional clips before treating the recording as complete.
:::

:::info
To download the audio and transcript files in bulk from Firebase, navigate to your Firebase storage to find your appspot name, then run the command `gsutil -m cp -r gs://my-bucket/studyName/audio .`.

Transcript files are generated only if you have installed the [Google Cloud Speech-to-Text extension](https://extensions.dev/extensions/googlecloud/speech-to-text) in Firebase.
:::

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    demoLinks={[
        {name: "Test Audio Demo", url: "https://revisit.dev/study/test-audio/"},
        {name: "Mic Check Demo", url: "https://revisit.dev/study/library-mic-check/"},
        {name: "Audio, Screen, and Webcam Recording Demo", url: "https://revisit.dev/study/demo-screen-recording/"}
    ]}
    codeLinks={[
        {name: "Test Audio Code", url: "https://github.com/revisit-studies/study/tree/main/public/test-audio"},
        {name: "Mic Check Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-mic-check/"},
        {name: "Audio, Screen, and Webcam Recording Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-screen-recording"}
    ]}
    referenceLinks={[
        {name: "Mic Check Library", url: "../../../libraries/mic-check/"},
        {name: "ReVISit Libraries", url: "../../components/libraries"},
        {name: "Downloading audio", url: "../../../analysis/data-export/#download-audio"}
    ]}
/>
