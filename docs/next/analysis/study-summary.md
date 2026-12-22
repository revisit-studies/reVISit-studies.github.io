# Study Summary

The study summary gives users a quick overview of their study at a glance. It provides a comprehensive overview of their study data in a single, easy-to-understand dashboard.

The summary is organized into three main sections: Overview Statistics, Component Statistics, and Response Statistics. At the top, participant filters allow you to filter the analysis by including or excluding **Completed**, **In Progress**, **Rejected**, **Timed Out**, or **Completed Late** participants. A stage selector is also available for filtering different study stages. For more details on stage management, see [Stage Management](../management/stage-management.md).

![Study Summary](./img/study-summary/study-summary.png)

## Overview Statistics

This section shows key numbers about the study.

![Study Summary Overview Statistics](./img/study-summary/study-summary-overview.png)

- Total Participants – total number of people in the study
- Completed / In Progress / Rejected / Timed Out / Completed Late – separate counts for each status. [Auto-timeout](./live-monitor.md#automatically-release-participant-slots) releases participant slots while allowing participants to finish; those who finish afterward count as Completed Late rather than Completed.
- Start Date / End Date – when the first participant started and the last one finished the study
- Average Time – average time participants spent on the study
- Average Clean Time – average time spent without browsing away from the study
- Correctness – overall percentage of correct answers

:::warning
Window visibility events are sometimes unreliable and may not fire consistently in certain browsers or situations. When clean time cannot be calculated reliably, the system sets the value to -1 to indicate an issue with the calculation. A clean time of 0 is valid: it means the study page was hidden for the entire task.

![Average Clean Time Warning](./img/study-summary/clean-time-warning.png)

For example, a warning icon may appear next to Average Clean Time in the Overview Statistics. Hovering over the clean time value shows how many data points were excluded from the overall clean time calculation.
:::

## Component Statistics

![Component Statistics table showing current and outdated components by Study Config version](./img/study-summary/study-summary-component.png)

This section shows each part of the study in a table you can sort, filter, and search.

- Component – name of the study part
- Participants – number of people who did this part
- Average Time – average time spent
- Average Clean Time – average time without browsing away
- Correctness – percentage of correct answers (shows N/A if the component has no correct answer)
- Configs – the config versions in which this component was used

Components are grouped by `component.id` (the key under `components` in your config), so the same component across multiple deployed configs is aggregated into a single row. Renaming a component therefore creates a new row rather than continuing the previous one.

Components that exist only in older configs — and not in the active one — are marked with an “Outdated” badge. These rows are grouped below current ones so they don't interfere with sorting.

## Response Statistics

![Response Statistics table showing current and outdated questions by Study Config version](./img/study-summary/study-summary-response.png)

This section provides details for each question, with each row representing a single question.

- Component – part of the study with this question
- Type – kind of response (see [BaseResponse](../../typedoc/interfaces/BaseResponse) for all response types)
- Question – question prompt
- Options – answer options given to the participants
- Correctness – percentage of correct answers
- Configs – the config versions in which this response was used

Responses are grouped by `response.id` within their component, so the same question across multiple deployed configs is aggregated into a single row. Changing a response's `id` therefore creates a new row rather than continuing the previous one.
