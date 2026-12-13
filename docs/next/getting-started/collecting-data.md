# Collecting Data Locally

Now that we have a working study, we'll look at how we can start collecting data.

By default, reVISit does not collect data. This is because you don't need to collect data while you're developing your study. Rather, you want to work on your stimuli and study design first, and then, when you're ready to test you can enable data collection.

ReVISit supports two modes of data collection:

1. Storing data on your **local computer**. This is useful for testing and if you are running an in-lab study. Local storage is also easy to set up.
2. Storing data on **Firebase or Supabase, a cloud storage provider**. This is useful and necessary if you want to run an online study.

In this getting-started guide, we will **only cover local storage**. For setting up cloud storage, please refer to the [Firebase tutorial](../data-and-deployment/firebase/setup.md) or [Supabase tutorial](../data-and-deployment/supabase/setup.md).

## Recording Data

Take the survey that you have created earlier! After you are done, use the menu on the top right, select “Next Participant” and take the survey again (using different values). Now you have recorded data for two participants.

![Next Participant](img/next-participant.png)

## Accessing Data

To access the data, open the analysis interface at http://localhost:8080/analysis and choose your study from **Select Study**, for example the `basic-questionnaire-study` from [Setting Up Your First Study](./your-first-study.md). You can also click **Analyze & Manage** on its landing-page card when data sharing is enabled. If the card or button is hidden, use the direct analysis URL; you do not need to make your data public to access it.

If you have not set up a study yet, you can explore the analysis interface on our [demo server](https://revisit.dev/study/): click **Analyze & Manage** on any of the demo studies, such as the Form Elements Demo below.

<img src={require('./img/study-card.png').default} alt="Study card for the Form Elements Demo with the Analyze & Manage and Go to Study buttons" width="500" />

You can now download your data with the buttons next to the study name: as the full nested JSON file, “flattened” in tabular data format (as [“tidy data”](https://r4ds.hadley.nz/data-tidy.html#sec-tidy-data)), or as a ZIP of the provenance data. Studies that record audio, the screen, or the webcam show additional download buttons for those recordings. For more information on downloading data, refer to [Data Export](../../analysis/data-export/).

![Download buttons for JSON, tidy CSV, and provenance data next to the study name in the analysis interface](img/download-data.png)

:::info
Note that the JSON data contains much more detailed data, including logs about mouse movements and browser fingerprints of participants.
:::

You can also preview your data in the [Participant View](../analysis/participant-view.md) or [Trial Stats](../analysis/trial-stats.md), which is especially useful if you're debugging your study.

## Resetting your Local Database

The data collected locally is stored in your browser and associated with the page. If you want to clear the data, e.g., because you have completed your pilots and are ready to start a study, you will need to reset the local storage of your browser associated with reVISit. How this works varies between browsers. For Chrome:

- Click the Tune Icon for reVISit or the Info Icon for localhost in the URL bar
- Select “Site Settings”
- Click “Delete Data”
- Reload the page

![Delete Local Database](img/delete-local-database.png)

This will clear your database.

:::warning
This cannot be undone. Be sure to back up your data if it is valuable.
:::

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    referenceLinks={[
        {name: "Firebase Setup", url: "../../data-and-deployment/firebase/setup"},
        {name: "Supabase Setup", url: "../../data-and-deployment/supabase/setup"}
    ]}
/>
