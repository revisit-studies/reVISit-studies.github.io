# Collecting Data Locally

Now that you have a working study, let's look at the data it collects.

When you run reVISit locally, data collection is on from the start: every session is recorded *in your browser*. This lets you try out your study and check the collected data while you develop it.

ReVISit supports two modes of data collection:

1. Storing data on your **local computer** (the default). This is useful for testing and if you are running an in-lab study. Local storage is also easy to set up.
2. Storing data on **Firebase or Supabase, a cloud storage provider**. This is necessary if you want to run an online study.

This guide **only covers local storage**. For setting up cloud storage, please refer to the [Firebase tutorial](../data-and-deployment/firebase/setup.md) or [Supabase tutorial](../data-and-deployment/supabase/setup.md).

## Recording Data

Take the survey that you have created earlier! After you are done, click **Next Participant** in the Study Browser, or select it from the menu at the top right, and take the survey again with different answers. Now you have recorded data for two participants.

![The Basic Questionnaire Study with the Study Browser open, showing the Next Participant button and the status Collecting Data](img/next-participant.png)

## Accessing Data

To access the data, open the analysis interface at [http://localhost:8080/analysis](http://localhost:8080/analysis) and choose your study from **Select Study**, for example the `basic-questionnaire-study` from [Setting Up Your First Study](./your-first-study.md). You can also click **Analyze & Manage** on its landing-page card when data sharing is enabled. If the card or button is hidden, use the direct analysis URL; you do not need to make your data public to access it.

If you have not set up a study yet, you can explore the analysis interface on our [demo server](https://revisit.dev/study/): click **Analyze & Manage** on any of the demo studies, such as the Form Elements Demo below.

<img src={require('./img/study-card.png').default} alt="Study card for the Form Elements Demo with the Analyze & Manage and Go to Study buttons" width="500" />

You can now download your data with the buttons next to the study name: as the full nested JSON file, “flattened” in tabular data format (as [“tidy data”](https://r4ds.hadley.nz/data-tidy.html#sec-tidy-data)), or as a ZIP of the provenance data. Studies that record audio, the screen, or the webcam show additional download buttons for those recordings. For more information on downloading data, refer to [Data Export](../analysis/data-export.md).

![Download buttons for JSON, tidy CSV, and provenance data next to the study name in the analysis interface](img/download-data.png)

:::info
The JSON file contains much more detail than the tidy CSV, including logs of mouse movements and each participant's browser, screen resolution, language, and IP address.
:::

You can also preview your data in the [Participant View](../analysis/participant-view.md) or [Trial Stats](../analysis/trial-stats.md), which is especially useful if you're debugging your study.

When you finish piloting, start a new [stage](../management/stage-management.md) to keep pilot data separate from your study data, or delete or archive data in [Data Management](../management/data-management.md).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    referenceLinks={[
        {name: "Firebase Setup", url: "../../data-and-deployment/firebase/setup"},
        {name: "Supabase Setup", url: "../../data-and-deployment/supabase/setup"}
    ]}
/>
