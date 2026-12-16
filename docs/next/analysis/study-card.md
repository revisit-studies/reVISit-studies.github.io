# Study Card

Each visible study has a card on the landing page. The card shows the study's preview image (if it has a `thumbnail`), title, description, a link to its source code, data-collection status, and icons for its modes, storage, and any audio, screen, or webcam recording. Click **Go to Study** to open the study.

If the browser you are using does not meet the study's [device restrictions](../designing-studies/appearance/device-restrictions.md), the card shows a red ban icon. Hover over it to see which requirements are not met.

When **Share Data and Make Analytics Interface Public** is enabled, the card also shows Participant status counts:

- **Completed** - the number of participants who have completed the experiment
- **In Progress** - the number of participants who started but have not completed the experiment
- **Rejected** - the number of participants who were rejected
- **Timed Out** and **Completed Late** - participants released by [auto-timeout](./live-monitor.md#automatically-release-participant-slots) who have not finished, and those who finished afterward. These badges appear only while auto-timeout is enabled or when the study has such participants.

With data sharing enabled, click **Analyze & Manage** to open the study summary in the analysis platform.

<img src={require('./img/study-card.png').default} alt="Study card with data sharing enabled, with the reVISit mode icons and the Participant status counts highlighted" width="600" />

When data sharing is off, the card remains visible, but Participant counts, configuration warnings and errors, and **Analyze & Manage** are hidden. The study description, status, and **Go to Study** remain available.

<img src={require('./img/study-card/data-sharing-off.png').default} alt="Study card with data sharing off: no Participant counts or Analyze & Manage button, and Go to Study still available" width="420" />

## Participant Limits

If the active stage has a [participant limit](../management/stage-management.md#controlling-recruitment), the card shows **Participant limit: N**. With data sharing enabled, it adds how many participants hold a place and how many of them have completed, for example **Participant limit: 40 · 12 enrolled (9 completed)**. Enrolled participants are those in progress or completed; rejected, timed-out, and late-completed participants do not hold a place. For studies with [between-subject factors](../designing-studies/sequences/factors.md#between-subject-factors), each condition is listed with its limit and counts, or as **disabled** if recruitment to it is turned off.

When no more participants can be admitted, the card shows a **Study full** badge, and the status reads **Reached Participant Limit, Study Full**.

## Condition and Factor Links

If the study uses [URL conditions](../designing-studies/sequences/url-conditions.md#choosing-a-condition-from-the-study-card), the card lists them under **Condition links (select to copy)**. For [between-subject factors](../designing-studies/sequences/factors.md#assigning-levels-with-study-links), **Factor links (select to copy)** lists every combination of levels. Click a link badge to copy the study URL with that condition or those levels set. To open the study directly, choose a condition or factor levels in the selectors next to **Go to Study**.

To organize the cards into sections or hide an entire card, see [Configuring the Landing Page](../data-and-deployment/landing-page.md).
