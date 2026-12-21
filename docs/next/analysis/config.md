# Config

The **Config** tab lists every version of your reVISit Spec that your Participants used, so you can tell which data came from which version of the study. Each time you change and deploy your `config.json`, reVISit stores the new version and identifies it by a hash of its content.

![Config table with three configs that share the version pilot but have different hashes; the latest deployed one is marked Current](./img/config/config.png)

## Versions

Each row is one version of the reVISit Spec:

- **Version** and **Date** come from `studyMetadata.version` and `studyMetadata.date`. The deployed version is marked **Current**.
- **Hash** identifies the content. Any change to the reVISit Spec gives a new hash, even if you forget to update the version number, as in the example above.
- **Time Frame** and **Participants** show when the version was used and by how many Participants, counting only the Participants that match your current filters. The current version can have zero Participants, and missing times are shown as `N/A`.

Update `version` and `date` whenever you change your reVISit Spec, so the versions are easy to tell apart:

```json title="public/study-name/config.json"
{
  "studyMetadata": {
    "version": "pilot",
    "date": "2026-02-17"
  }
}
```

## Viewing, Downloading, and Comparing Versions

- **View** shows the full JSON of a version, so you can check exactly which settings Participants saw.
- **Download** saves a version as `{studyId}_{hash}_config.json`. Select several versions to download them together as `{studyId}_config.zip`, for comparison or archiving. To edit or rerun a study, keep the original reVISit Spec and assets. The downloaded version can include generated fields that the input schema rejects.
- **Compare** shows the differences between two selected versions, with removed content in red and added content in green. Changes that only affect whitespace aren't shown.

## Analyzing Specific Versions

The **Config** filter at the top of the analysis interface limits every tab to the Participants who used the selected versions. Versions are listed as `{version} - {first 6 characters of hash}`, such as `pilot - abc123`. Use it to exclude pilot data, analyze only your final version, or compare responses across versions.

## Empty Results and Loading Errors

- **No Study Config versions are available for the current filters.** No Participants matching your filters used a saved version. Try including more Participants.
- **Unable to load saved Study Config versions.** The request failed. Check your connection and reload the page.
- **Unable to identify the current Study Config version.** reVISit couldn't determine which version is deployed, so no version is marked **Current**. You can still view, download, and compare the versions Participants used. Reload the page to try again.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    demoLinks={[
        {name: "Survey Demo", url: "https://revisit.dev/study/analysis/stats/demo-survey/config"}
    ]}
/>
