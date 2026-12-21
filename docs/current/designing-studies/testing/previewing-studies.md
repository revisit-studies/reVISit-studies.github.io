# Previewing Studies

While you build a study, take it yourself to check its content, sequence, and responses. Run `yarn serve` and open your study at `http://localhost:8080/<study-id>`, or open a deployed study.

## Development Mode

Previewing tools are available when the study's [Development Mode](../../management/revisit-modes.md#development-mode) is on, which is the default for a new study. Turn it off before collecting data from Participants, so they can't jump between components.

In Development Mode, the **Study actions** menu (the three-dot menu at the top right of the page) adds these items:

- **Study Browser:** Opens or closes the [Study Browser](./study-browser.md).
- **Next Participant:** Starts the study again as a new Participant.
- **Analyze & Manage:** Opens the study in the analysis interface.

## Moving Through a Study

Click through the study as a Participant would, or use the [Study Browser](./study-browser.md) to jump to any component. Its **Participant View** tab lists the current Participant's sequence, after randomization, sampling, and other conditions are applied. Click **Next Participant** to generate a new sequence and check that, for example, a random or Latin-square order changes as expected.

The **Browse Components** tab lists every component in the reVISit Spec, so you can check a component that the current Participant's sequence doesn't include. Select a component in either tab to see its parameters, responses, and correct answers in the **Component details** panel.

## Starting Over After a Loading Error

If your browser's saved progress in a study can no longer be loaded, the study shows **ReVISit could not load**, and **Retry** fails again. In Development Mode, the screen also offers **Start a new session** next to **Retry**. It discards your saved progress in this study and starts it again as a new Participant. The button is not shown for studies with Development Mode turned off, or when the URL names a Participant ID.

## Exporting a Page as a PDF

To save the current page as a PDF, for example to share study materials with collaborators, open **Study actions** and select **Export page as PDF**. See [Export Study Pages to PDF](../../analysis/data-export.md#export-study-pages-to-pdf) for what the export captures.
