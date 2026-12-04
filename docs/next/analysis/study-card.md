# Study Card

Each visible study has a card on the landing page. From top to bottom, the card shows:

- **Thumbnail** - the image set by `studyMetadata.thumbnail` in your Study Config, or the reVISit logo if you don't set one. See [Add a study thumbnail](../data-and-deployment/landing-page.md#add-a-study-thumbnail).
- **Title and source link** - the study title from `studyMetadata.title`. The GitHub icon next to it opens the study's folder in the repository set by `VITE_REPO_URL` in your `.env` file.
- **Mode and setting icons** - the current [ReVISit Modes](./revisit-modes.md), the storage engine, and any audio, screen, or webcam recording the study uses. Hover over an icon to see what it means.
- **Description** - the `studyMetadata.description` from your Study Config. Markdown links in the description open in a new tab.
- **Buttons** - click **Go to Study** to open the study. With data sharing enabled, click **Analyze & Manage** to open the study summary in the analysis platform. Both buttons are links, so you can also open them in a new browser tab.
- **Status footer** - the data-collection status, such as **Ready to Collect Data**, **Collecting Data**, or **Data Collection Disabled**.

When **Share Data and Make Analytics Interface Public** is enabled, the status footer also shows Participant status counts:

- **Completed** - the number of participants who have completed the experiment
- **In-Progress** - the number of participants who started but have not completed the experiment
- **Rejected** - the number of participants who were rejected

![Study card with data sharing enabled, showing the thumbnail, Participant status counts, and the Analyze & Manage button](./img/study-card/data-sharing-on.jpg)

When data sharing is off, the card remains visible, but Participant counts, configuration warnings and errors, and **Analyze & Manage** are hidden. The thumbnail, description, status, and **Go to Study** remain available.

![Study card with data sharing off and Go to Study still available](./img/study-card/data-sharing-off.jpg)

To organize the cards into tabs and groups, add an introduction, or hide an entire card, see [Configuring the Landing Page](../data-and-deployment/landing-page.md).
