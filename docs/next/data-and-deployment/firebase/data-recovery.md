# Data Recovery

ReVISit stores study and participant data in Firebase, which is backed by Google Cloud services. Over time, you may need to restore an accidentally deleted file, or review the history of changes to a stored object. This page describes how to recover data and view history of changes to a file using Firebase and Google Cloud Storage.

:::warning
By default, Object Versioning is disabled for Firebase storage buckets. Without it, there is still a **one-week soft delete recovery window** in which data can be restored.
:::

ReVISit data stored with Firebase lives in Google Cloud services:

- **Cloud Storage for Firebase**, which uses a **Google Cloud Storage bucket**, holds participant records (answers, timing, and metadata), study configs, the sequence arrays that assign participants their task order, provenance, and audio, screen, and webcam recordings and transcripts. Each participant's record is stored at `prod-<studyId>/participants/<participantId>_participantData` (`dev-` instead of `prod-` for local development).
- **Cloud Firestore** holds the study's settings and assignment state, such as the [reVISit modes](../../management/revisit-modes.md), stages, and each participant's sequence assignment and status.

Object Versioning and soft delete apply to Cloud Storage only, so they can recover participant records, configs, provenance, and recordings, but not the data in Cloud Firestore.

Starting with reVISit 3.1, participant records and sequence arrays are stored gzip-compressed, with a `Content-Encoding: gzip` header. Browsers decompress them automatically when you download them from the Google Cloud Console. If a downloaded file is not readable JSON, decompress it with a gzip tool. Objects stored by earlier versions remain uncompressed.

## Viewing Version History for a Single Stored Object

Object version history is managed through Google Cloud Storage, not directly in the Firebase UI.

Every noncurrent object version is stored and billed until removed (manually or with lifecycle rules). For some studies in reVISit, such as studies that store large amounts of provenance data, this may **significantly increase costs**.

1. Enable Object Versioning on your bucket:
   - Open the [Google Cloud Console](https://console.cloud.google.com/).
   - Go to **Cloud Storage** -> **Buckets** -> your Firebase bucket.
   ![Google Cloud Storage buckets page with a Firebase bucket selected](./img/data-recovery/step1.png)
   - Open the **Protection** tab and enable **Object versioning**.
   ![Google Cloud Storage Protection tab with Object versioning](./img/data-recovery/step2.png)
2. View versions for one object:
   - In the bucket's **Objects** tab, change **Show** to **Live and noncurrent objects**.
   - Click the object name.
   ![Google Cloud Storage Objects tab showing live and noncurrent object versions](./img/data-recovery/step3.png)
   - Open the **Version history** tab to see each generation.
3. (Optional) Restore an older version from that same version history view.

## How Long Version Histories Last

- By default (without Object Versioning), deleted files are recoverable for **one week (7 days)** via the bucket's soft delete policy.
- With Object Versioning enabled, noncurrent versions are retained until you delete them.
- There is no default limit on the number of versions kept.
- If you want automatic cleanup, add Object Lifecycle rules (for example, delete noncurrent versions after N days).
- Noncurrent versions are billed as stored Cloud Storage data, so turning on version history will increase storage costs.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    referenceLinks={[
        {name: "Cloud Storage for Firebase", url: "https://firebase.google.com/docs/storage"},
        {name: "Google Cloud Console", url: "https://console.cloud.google.com/"},
        {name: "Object Versioning", url: "https://cloud.google.com/storage/docs/object-versioning"},
        {name: "Using Versioned Objects", url: "https://cloud.google.com/storage/docs/using-versioned-objects"},
        {name: "Cloud Firestore Locations", url: "https://firebase.google.com/docs/firestore/locations"}
    ]}
/>
