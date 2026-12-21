# Data Management

The reVISit analytics platform provides a robust way to manage, backup, and restore your user data.

## Study Visibility

In the study's **Manage** tab, use **Show study on landing page** to control whether the study appears in the public study list. By default, studies are visible. Hide a study when Participants should not be able to browse to other studies or conditions from the landing page.

This setting only hides the study from the landing page. It does not protect the study URL or restrict access to its data. Configure study access and authentication separately if the study should not be public. Re-enable visibility when you want the study to appear in the list again.

## Choose Storage for New Sessions

For a cloud storage study, open the **Datastore** tab and switch **Use local storage for new sessions** on or off. The tab is available when authentication is enabled and a listed administrator is signed in and verified. See [User Management](./user-management.md) for authentication setup. This is useful when you need to temporarily stop new sessions from writing to the configured cloud database.

Before changing the switch, check **Configured storage** (the Firebase or Supabase backend set for this deployment) and **Currently used for analytics** (the backend this page is reading). The tab also shows the deployed `VITE_STORAGE_ENGINE` value and either `VITE_FIREBASE_CONFIG` or the Supabase URL and anonymous key. These details are read-only; changing them requires updating the deployment configuration. **Open database** opens the Firebase Firestore data page or Supabase table editor for the configured project in a new tab. If the Supabase URL does not identify a dashboard project, the link is **Open configured endpoint** and opens that URL instead. Access to the provider page depends on your provider account.

Changing the switch reloads the page and affects new sessions only. Participants who are already in progress continue using the storage they started with. While the switch is on, each new Participant's data stays in that Participant's browser and is not uploaded if cloud storage is re-enabled later. Use this setting only when local-only collection is appropriate for your study.

![Datastore panel showing configured storage, analytics storage, the database link, and the switch for new local sessions](./img/data-management/datastore-controls.png)

In this example, the local-storage switch is off, so new sessions use the configured Firebase backend.

## Snapshots

A **snapshot** saves a copy of the study data and Participant assignments without clearing live data. In **Manage**, select **Snapshot**, then **Create**. The copy appears under **Snapshots**.

<img src={require('./img/data-management.png').default} alt="The Data Management section of the Manage tab: Snapshot, Archive, and Delete buttons, and a Snapshots table with Completed, In Progress, Rejected, Timed Out, and Completed Late counts and actions for each snapshot" width="700" />


### Snapshot Participant Status

The Snapshots table lists the most recently created snapshot first and summarizes its participant status at the time of the snapshot:

- **Completed**: Participants who completed the study and were not rejected or automatically timed out.
- **In Progress**: Participants who had not completed the study and were not rejected or automatically timed out.
- **Rejected**: Participants who were rejected, including after an automatic timeout.
- **Timed Out**: Participants whose place was released by [auto-timeout](../analysis/live-monitor.md#automatically-release-participant-slots) and who had not finished.
- **Completed Late**: Participants who finished after an automatic timeout. They are counted here rather than as **Completed**.

New snapshots store these counts when they are created. For an older snapshot, reVISit calculates the counts the first time you view it. The table shows **Loading...** during that calculation or **Unavailable** if the counts cannot be calculated. You can still rename, restore, delete, or download that snapshot while a count is loading or unavailable.

## Archiving Data

Wait until Participants have finished and all uploads have stopped before archiving or restoring. Otherwise, the backup may miss recent responses or recordings.

Select **Archive** to save a snapshot and clear the live dataset for a new round of data collection. If the backup fails, reVISit stops before clearing live data.

## Restoring a Snapshot

Select **Restore Snapshot** beside the copy you want to use. ReVISit backs up any live data before replacing it. The selected snapshot stays in the list.

**If cleanup or restore fails**, keep the backup created just before the operation. Check the live data before resuming collection, since some files may already have been removed or replaced.

## Deleting a Snapshot

To free storage space, select the delete icon beside the snapshot and follow the confirmation prompt.

:::danger
All data deletion is permanent. Once deleted, you will not be able to view or download this data.
:::

## Deleting Live Data

**Delete** clears live data for this study without creating a snapshot. Use **Archive** if you need a backup.

:::danger
All data deletion is permanent. Once deleted, you will not be able to view or download this data.
:::
