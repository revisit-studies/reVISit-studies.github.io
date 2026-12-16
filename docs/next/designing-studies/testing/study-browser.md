# Study Browser

The Study Browser shows how a Study Config is structured and, when an Analyst views a Participant's data, how that Participant moved through the study. Hover over an indicator to view its details.


## Reading the Study Browser

### Study Structure

- **Imported library:** The package-import icon marks a component or sequence from an imported library. Hover over it to see the library name.
- **Interruption:** The brain icon marks an interruption inserted into the normal sequence flow, such as a break or attention check.
- **Conditional block:** The tree icon marks a block whose contents or progression depend on conditions.


### Flow and Ordering

- **Skip condition:** The forward-arrow icon marks a block that can send a Participant to a later component or block. Hover over it to see a summary of the condition and destination.
- **Random or Latin-square block:** The shuffle icon marks a block whose components use `random` or `latinSquare` assignment.


### Factors

For studies that use [factors](../sequences/factors.md), the Study Browser shows how they shape the sequence:

- **Between-subject factors:** The level assigned to the current Participant appears below the study status, for example **Between Subjects: fontSize=24px**. Blocks that depend on a between-subject factor show the person-plus icon and a badge with the assigned level. Hover over a badge to see the factor name and level.
- **Trials generated from factors:** Components created by factors are labeled with their factor levels, followed by the component they use. For example, **GREEN · RED — stroopTrial** is a trial of the `stroopTrial` component with the levels `GREEN` and `RED`.

<img src={require('./img/study-browser/factors.png').default} alt="Study Browser for a Stroop study showing the between-subject factor fontSize=24px in the header and on blocks, and trials labeled by their color levels" width="360" />

See the [Stroop demo with factors](https://revisit.dev/study/demo-factors-markdown-stroop/) for a live example.

### Response Randomization

- **Random responses:** The three-dot die means that response items are displayed in random order.
- **Random options or questions:** The five-dot die means that the options in a radio, checkbox, or button response—or the questions in a matrix response—are displayed in random order.

Response order and option/question order are configured independently.

![Study Browser showing the five-dot random-options indicator, the three-dot random-responses indicator, and a tooltip](./img/study-browser/randomization-indicators.png)

![Study Browser showing imported-library, conditional, and random-order indicators with the imported-library tooltip open](./img/study-browser/structure-indicators.png)


### Participant Status

These icons describe the Participant's overall study status, not whether an individual task response was correct.

- **Completed:** Green checkmark.
- **In progress:** Blue progress ring.
- **Rejected:** Red X.


### Task Correctness

These icons appear for an individual task response when an Analyst views Participant data.

- **Correct:** Green checkmark.
- **Incorrect:** Red X.
- **Correctness not configured:** Gray checkmark. The tooltip reads: “Response recorded; correctness not configured.”
- **Unfinished:** Orange progress icon.

**Skipped** means a skip condition was triggered during participation, so the Participant did not see the item. **Excluded** means the item was left out of the Participant's generated sequence because of sampling, randomization, or condition filtering. An excluded item was not skipped after an answer.


### Recordings and Time

- **Monitor:** An orange monitor means a screen recording is available for the task.
- **Microphone:** An orange microphone means an audio recording is available for the task.
- **Browsed away marker:** A black bar or tooltip marks a point when the Participant browsed away from the study.
- **Hourglass:** The Duration column uses an hourglass icon to identify the recorded duration.


### Other Controls

- **Chevron:** Expand or collapse a block.
- **Copy icon:** Copy the participant ID from the ID column.


### Component Details

The collapsible **Component details** panel at the bottom of the Study Browser shows the component that is currently displayed. Click its header to expand or collapse it. It has these sections:

- **Parameters:** The component's parameters.
- **Responses:** Each configured response. Hover over a response to highlight it on the page.
- **Correct Answer:** The configured correct answers, if any.
- **Participant Answer:** The recorded answers, when the component has been answered.
- **Description:** The component's `description`, when set.
- **Task Meta:** The component's `meta` object, when set.
