# Participant Replay

The participant replay can be used for an overview of each participant's study.

![Participant View timeline with task-order and layout controls, and a browsed-away interval](./img/participant-replay/participant-replay.png)

To view the provenance or audio replay for a single participant, click the expand icon to open their data row, then select a task on the timeline.

![Single Replay](./img/participant-replay/participant-replay-single.png)

## Order Tasks in the Timeline

Use the **Order** selector in the toolbar above the participant table to choose how tasks and their labels are listed in each expanded timeline. In the **Time** layout, task bars retain their time-based positions and widths. In the **Uniform** layout, the selected order determines their left-to-right placement.

- **Sequence** (default) lists tasks in the sequence generated and recorded for that Participant.
- **Answer time** lists tasks by the time they began. Tasks that were never started appear after started tasks, in sequence order.


## Choose a Timeline Layout

Use the **Time / Uniform** control in the toolbar above the participant table to choose how task bars are sized in each expanded timeline. This setting changes the timeline layout, not the task order selected with the **Order** control.

- **Time** (default) positions and sizes task bars using their recorded start and end times. It also shows when the Participant browsed away from the study. Long periods without recorded component timing are compressed and marked with `//`; hover over the marker to see the duration of the gap.
- **Uniform** gives every task the same width, making short tasks easier to select and compare. Each task is at least 48 pixels wide. If all task bars do not fit in the table, scroll horizontally to view the rest of the timeline. Because this layout does not represent duration, browsed-away markers are hidden.

Uniform mode does not change the task order selected with the **Order** control. Task colors continue to distinguish correct, incorrect, incomplete, and recorded responses whose correctness is not configured.

## Replay a Task

Task replay can include provenance, audio, and screen or webcam recordings, depending on what the study collected. Recordings and provenance follow the same replay clock. Provenance restores the task stimulus, showing what Participants saw while taking the study. This includes the moment validation errors were revealed after a Participant attempted to continue, so replay shows the same highlighted validation state.

Use the controls in the replay footer:

- **Play / Pause** starts or pauses playback.
- Click a point on the audio/provenance timeline to jump to that time.
- **Speed** (shown as a multiplier such as **1x**) changes the playback speed.
- **Restart** appears when the task ends. Select it to play the task again from the beginning.

The timer follows the task's recorded start and end times. If an audio or video recording is shorter than the task, the timer and provenance replay continue through the remaining time.

Scroll the page to reach long task instructions or sidebar responses. The task content and response sidebar scroll together, while the replay controls stay fixed at the bottom.

:::info
The **Next Participant** actions in the study header menu and Study Browser are disabled during replay because they create a new Participant session. To review another recorded Participant, use the Participant selector in the replay footer.
:::

For stimuli that use managed Trrack provenance, replay follows the recorded interaction path, including undo, redo, and revisiting an existing state. Historical graph-only provenance remains replayable, but may not reproduce those traversals as faithfully.

## Replay Screen and Webcam Recordings

When both screen and webcam recordings are available for a task, use **Replay layout** to choose how to view them:

- **Side by side** places the screen and webcam recordings next to each other.
- **Picture in picture** overlays the webcam recording on the screen recording.
- **Webcam on top** places the webcam recording above the screen recording. Choose **Small**, **Medium**, or **Large** to adjust its size.

The recordings share the replay controls, so seeking or changing playback speed keeps them synchronized. See [Record a Participant's webcam](../designing-studies/recording/record-screen.md#turning-on-screen-and-webcam-recording) for setup instructions.

If the screen recording was uploaded but is still processing, replay shows the stimulus with a yellow status alert and the screen video is unavailable. Wait up to 15 minutes after the upload, then reload the replay page to check again. Playback stays unavailable while processing is pending.

![Participant replay with synchronized screen and webcam videos, Webcam on top selected, and Medium webcam size selected](./img/participant-replay/screen-webcam-layout.png)

The example uses a synthetic screen recording and a test camera feed.


:::info
If a participant hasn't completed any tasks yet, you'll see a warning message indicating that no task data is available for replay. This typically happens when a participant is still in progress or dropped out before submitting any responses.
![Incomplete task](./img/participant-replay/participant-replay-incomplete.png)
:::

### Browser Compatibility

Video playback can depend on the browser used to record it. When a screen or webcam recording was captured in a different browser, a warning above the replay footer identifies the Participant's browser and your current browser, because playback may not work properly. If the recording does not play, open the replay in the browser named in the warning. You can close the warning to continue reviewing the task.

## Paused and Muted Recordings

The timeline of each task marks when recording was paused or muted, and when the Participant left the study, with a legend below the timeline:

- **Recordings paused:** an orange, hatched band across the whole timeline, also for tasks without audio. This appears if the study lets Participants [pause recordings](../designing-studies/recording/recording-audio.md#pausing-recordings). During a pause, screen and webcam recordings show black frames and audio is silent.
- **Microphone muted:** a bar on the audio row, for example with [click-to-record](../designing-studies/recording/recording-audio.md#click-to-record).
- **Browsed away:** a gray band on the lower row while the study page was hidden, for example because the Participant switched to another tab.
- **Study out of focus:** a blue band on the lower row while the study tab was recorded but another window had focus. Dashed bands are estimates.

![The replay timeline of a task. An orange, hatched band labeled Paused covers most of the timeline, and a blue band on the lower row marks when the study was out of focus. A legend below the timeline explains Recordings paused and Study out of focus.](./img/participant-replay/replay-paused-timeline.png)

Hover over an interval to see its start and end time, for example "Recordings paused from 00:12 to 00:30" or "Microphone muted from 00:05 to 00:09".

## Inspect Global Variable History

For studies using [Global Variables](../designing-studies/sequences/global-variables.md), use the **Submission history** selector to choose an original or revised submission. Replay restores the selected path's accepted answers and entry values, including the recording assets associated with that visit. It displays the recorded result without rerunning submission actions or stimulus updaters and does not change the Participant's saved data.

## Link to a Timestamp

If you’d like to link to a specific timestamp in the replay, you can use the `&t` query parameter in your URL.
For example, this link will jump to 40 seconds in the replay: https://revisit.dev/study/example-brush-interactions/LzE2MTl4ZVRMTk5nSFlNYmd1ZDhjZz09?participantId=e4377e49-0f35-461a-bd9c-c31523599db7&t=40s

![Participant Replay Timestamp](./img/participant-replay/participant-replay-timestamp.png)

You can specify time in different formats:
- Milliseconds: `&t=1000`
- Seconds: `&t=1s`, `&t=70s`
- Minutes: `&t=2m`, `&t=10m30s`
- Hours: `&t=1h30m`

Choose a timestamp within the task's recorded duration.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    demoLinks={[
        {name: "Brush Interactions Demo", url: "https://revisit.dev/study/analysis/stats/example-brush-interactions"}
    ]}
    codeLinks={[
        {name: "Brush Interactions Code", url: "https://github.com/revisit-studies/study/tree/main/public/example-brush-interactions"}
    ]}
/>
