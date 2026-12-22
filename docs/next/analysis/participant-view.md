# Participant View

The participant view displays the user data of a study in a table format. It is designed to allow researchers to inspect each record in detail.

![The Participant View tab: stage, config, and participant status filters above a table of participants with status, stage, ID, duration, start time, correct answers, and metadata columns; one row is expanded to show the participant's sequence as a timeline](./img/participant-view.png)

Each row represents a record of a participant in the study. It includes the participant's ID, status indicator, stage, metadata (resolution, user agent, IP address, language), time they spent, and count of correct answers.
For each trial, all question IDs and corresponding answers are displayed in the same cell. The time the participant spent on the trial is shown in a separate cell.

The **Status** column distinguishes completed, in-progress, and rejected participants. Participants whose slots were released by [auto-timeout](./live-monitor.md#automatically-release-participant-slots) show **Timed out**. If they subsequently finish, the cell shows **Late**, with the tooltip **Completed late after timing out**. These participants remain separate from ordinary completions.

The analysis status filters include **Completed**, **In Progress**, **Rejected**, **Timed Out**, and **Completed Late**; all five are included by default. Deselect statuses to exclude them from the analysis and downloads. If a participant is rejected after an automatic timeout, their status is **Rejected**.

If participants started the study with a [URL condition](../designing-studies/sequences/url-conditions.md), the filter bar also shows a **Condition** filter. Select **ALL** or one or more conditions to limit the analysis tabs and downloads to those participants. When the study's sequence uses conditions, participants who started without one are listed as `default`.

You can quickly navigate to different studies by using the study switcher in the top right corner.

## Inspect Study Config versions

Open the **Config** tab in the analysis interface to see saved versions of the study's reVISit Spec. The table shows each version's label, short hash, date, time frame, and the number of currently visible participants who used it. The current version is marked **Current**. Analysis filters determine which participants are included in the counts and time frames.

Use **View** to inspect a saved config or **Download** to save it as a JSON file. Select configs with the checkboxes to download several as a ZIP; select exactly two to compare their JSON, with added and removed lines highlighted. The tab lists saved configs available from the study's storage, so it may not include versions that were never saved.

## Rejecting Participants

Reject participants whose data you want to exclude, for example because they did not follow the instructions. Only study administrators can reject participants or undo a rejection; for other users the buttons are disabled.

1. Select one or more participants with the checkboxes in the table.
2. Click **Reject Participant** (or **Reject Participants**). The button shows how many of the selected participants are not yet rejected.
3. Optionally enter a reason under **Please enter the reason for rejection.** If you leave it empty, the reason is **Rejected by admin**.
4. Confirm with **Reject Participant**.

Rejected participants show an X icon in the **Status** column, with the reason below it. Their data is retained, and the **Rejected** status filter controls whether they are included in the analysis and downloads. Rejection frees the participant's place in [stage and condition limits](../management/stage-management.md#controlling-recruitment), and their sequence is reassigned to the next new participant. A participant who is still working discovers the rejection on their next save.

To restore rejected participants, select them and click **Undo Reject Participant** (or **Undo Reject Participants**), then confirm. Undo fails once a new participant has been given the rejected participant's sequence, and restoring participants can leave your Latin squares unbalanced. A restored participant counts toward the limits again, even if that exceeds them.

The participant replay footer has the same **Reject** and **Undo Reject** buttons for the participant being replayed.
