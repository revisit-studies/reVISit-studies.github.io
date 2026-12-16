# FAQ

Below is a list of frequently asked questions.

If you have a question that is not answered by this page or the rest of the [documentation](../introduction/), you can join the [reVISit Slack group](https://revisit-nsf.slack.com/join/shared_invite/zt-25mrh5ppi-6sDAL6HqcWJh_uvt2~~DMQ). Otherwise, you can contact us at [contact@revisit.dev](mailto:contact@revisit.dev).

### Q: Something weird is happening while I debug my study. What should I do?

A: If you're debugging your study by re-taking parts of the study over and over, you might get into an awkward state with the data that's stored. This doesn't happen when participants take the study, because they'll only take it once. You can click “Next Participant” in the study browser, and/or clear your browser cache and local storage to resolve this issue.

### Q: My stimulus shows a 404 error and I can't continue. What's wrong?

A: ReVISit couldn't load the component's file. The most common causes are a wrong `path` (paths are relative to `public/`), capitalization that doesn't match the file name, and a file that wasn't deployed. See [Missing Stimulus Files](./designing-studies/testing/missing-stimulus-files.md).

### Q: Should I use JSON or YAML for my reVISit study configuration?

A: Both JSON and YAML are fully supported for reVISit study configurations. JSON is recommended for most users, especially beginners, because it provides full schema validation support in IDEs like VSCode, giving you autocomplete and error detection.

YAML is a good alternative if you prefer cleaner, more readable syntax and want to add comments to your configuration. However, YAML doesn't support the same level of IDE schema validation.

### Q: Is there a version of this application that I do not need to host myself?

A: ReVISit is designed so that the study creators have full control over the data collected from their study. While the reVISit team (currently) offers no hosting platform, we designed the reVISit repository to make hosting the application yourself as simple as possible using GitHub Pages and Firebase or Supabase. Using these tools requires no domain name setup, no external server to host the application (unless self hosting Supabase), and no backend database to store your data; all of this can be achieved by using Firebase/Supabase and GitHub pages. Please see [Firebase Setup](../data-and-deployment/firebase/setup/) or [Supabase Setup](../data-and-deployment/supabase/setup/). See [here](../data-and-deployment/deploying-to-static-website) for deploying to GitHub pages.

However, we are considering making hosting available in a future version to further simplify the process of creating your own study. Let us know if that would be important to you!

### Q: I need a specific type of form element that's not in the library, what can I do?

A: Use a [custom form element](./designing-studies/responses/custom-form-elements.md). It is a React component you write that reVISit treats like a built-in response, so it gets validation, correct answers, data storage, provenance tracking, and replay.

If the answer comes from interacting with the stimulus itself, such as clicking a bar in a chart, build the stimulus as a custom web page or [React component](./designing-studies/components/react.md) and report the answer to reVISit instead.

If you build a form element that others could use, consider submitting a PR that adds it to reVISit.

### Q: I already have a website where I'd like to host reVISit. How can I use reVISit in an already existing website?

A: ReVISit is designed to be a single page web application. If you run `yarn build` inside your forked repository, the bundler will generate a `dist` directory containing all the necessary code for a static deployment. In this directory is the `index.html` file which is the entry point for the application — no additional setup is necessary. For example, if you are using [AWS S3 static website hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html), you can upload the `dist` directory to the S3 bucket and then use this `index.html` file as the entry point when prompted. Please note that you will still need to set up a storage engine (e.g., Firebase or Supabase) to store the data collected from your study and update the `.env` file accordingly.

### Q: I have to store my data in a specific country / region. How do I do this with Firebase?

A: Firebase lets you choose the region for both Firestore and Storage. Please see [here](https://firebase.google.com/docs/firestore/locations) for documentation on how to choose these regions for both the Real Time Database and Cloud Firestore/Cloud Storage.

### Q: I don't want to use Firebase, what other options do I have?

A: We also support an open, self-hosted alternative to Firebase called [Supabase](https://supabase.com/), which is backed by PostgreSQL. You will have to run this on a server you control. For details, see the [documentation](../data-and-deployment/supabase/setup/).

### Q: How do I store data in other database?

A: In short: we don't support databases other than Firebase / Supabase (PostgreSQL). However, reVISit is designed with “storage engines” in mind. By default, we use the local storage engine (data being stored directly on the user's computer) for development or for in-lab studies and the other storage engines for production builds. You can view the [source code](https://github.com/revisit-studies/study/tree/main/src/storage/engines) to design your own storage engine that best fits your needs. If you make a storage engine to suit your own needs, please consider making a [pull request](https://github.com/revisit-studies/study/pulls) so that we can improve reVISit for all users.

### Q: I had Firebase connected but it no longer works locally. What happened?

A: A common issue is that the debug token changes while you are developing. Whenever you clear the cache, your debug token might change which means you'll have to re-register the debug token in the App Check section of Firebase. [Review the tutorial](../data-and-deployment/firebase/setup/#adding-an-app-to-the-firebase-project) to see how to register a debug token.

:::warning
A common issue in Google Chrome is the debug token changing whenever the application is restarted or the page is refreshed. To solve this issue you will have to exit Chrome and re-launch it.
:::

### Q: I see two different times reported for the duration of a trial, one of them is called “clean time”. What is that?

A: We report the total time it took a participant to complete a task as duration, but we also report a **clean time** duration that subtracts inactive periods from the total time. Technically, we determine that a browser window is inactive for a period of time based on the [`visibilitychange event`](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event), which fires, e.g., when the participant switches to a different tab. We subtract that inactive time from the total duration for the clean time. It's often the case that a participant gets distracted and does something unrelated to the study, and then comes back to the study to continue. Clean time is a way to identify these situations and prevent extreme outliers from being considered in timing data. However, there are ways for participants to become distracted that are not tracked by clean time, such as when they step away from their computer and keep their browser open.

### Q: Can I include metadata from my study configuration in a tidy CSV export?

A: Yes. You can attach metadata to components in your study configuration using the [`meta`](../typedoc/interfaces/BaseIndividualComponent/#meta) field. When you download data as a [tidy CSV](../analysis/data-export/), open the CSV Exporter and enable the `meta` attribute to include that metadata in the exported file. This is useful for carrying condition labels or other task-level annotations into your analysis.

### Q: What happens if there's an error during study initialization?

A: In a production build configured for Firebase or Supabase, a storage connection failure blocks participation so data is not collected without reaching the configured backend. After a five-second grace period, ReVISit shows an error. Ask the Participant to check their internet connection and select **Reconnect**, which reloads the page and tries the configured storage again. The modal includes a link to your `uiConfig.contactEmail` and copyable diagnostic metadata — including the study ID, participant ID, storage engine, UTC timestamp, and current URL — so the Participant can quickly forward useful context to the Study Designer.

![Storage disconnected](./img/faq/storage-disconnected.png)

If saving an answer or provenance fails after the study starts, ReVISit shows a blocking **Failed to Save Response** modal. Ask the Participant to select **Retry** and wait for it to close before continuing; ReVISit retries queued writes and resumes only after they succeed.


In a non-production build, ReVISit can fall back to local storage after warning that the configured cloud storage failed. Do not assume this locally stored data will be synchronized to Firebase or Supabase later.

If the application cannot start for another reason, ReVISit shows a **ReVISit could not load** screen instead of leaving the page blank. Select **Reload** to retry without changing the current URL. Production builds hide raw backend and configuration details from Participants; local development builds display diagnostic details for the Study Designer. If reloading does not resolve the problem, check the browser console, the Study Config, and the configured storage service. Study Config validation errors continue to use the detailed config error list so they can be corrected directly.

### Q: How does reVISit make sure a participant's final answers are saved at the end of the study?

A: When a participant reaches the end of the study, reVISit runs a finalize loop to confirm that all queued writes have been successfully stored before marking the participant as completed. If a write fails — for example, due to a transient network issue — the system automatically retries with backoff, starting at 2 seconds and increasing with each failure. As a result, participants won’t see the “complete” screen until their data is safely stored.

### Q: When I open Replay or Coding in another tab, do my changes sync between them?

A: Yes — when you click **Replay** or **Coding** from an analysis tab, the new tab is linked to the originating tab. Changing the participant, trial, or playback speed in either tab updates both. Sync is scoped to that parent/child pair, so unrelated analysis tabs you opened separately won't interfere with each other.

### Q: How can I ensure balanced numbers of participants between conditions in my between subjects study design?

A: There are several strategies to ensure balanced participant numbers between conditions in your between subjects study design using reVISit:

1. **Between-subject factors with participant limits per condition**: Declare the variable that differs between conditions as a [between-subject factor](./designing-studies/sequences/factors.md#between-subject-factors). ReVISit then assigns each participant one condition. In [Stage Management](./management/stage-management.md#controlling-recruitment), you can monitor how many participants each condition has, set a maximum number of participants per condition, and stop recruiting for conditions that are full. This is the most direct way to keep conditions balanced within one study.
1. **Assigning participants to conditions via URL parameters**: You can assign participants to specific conditions via URL parameters using [study conditions](../designing-studies/sequences/url-conditions/). This enables you to create custom recruitment links for each condition, making it easier to control participant distribution.
1. **Latin square design**: As described in the [Study Sequences documentation](../designing-studies/sequences/study-sequences/#latin-square), you can use Latin square sequences to systematically vary the order of conditions across participants. This helps ensure that each condition appears in each position equally often. However, be aware that if participants drop out or are rejected, this can affect the balance (see the documentation of [Latin squares](../designing-studies/sequences/study-sequences/#latin-square) for more details).
1. **Random assignments**: If you are recruiting a large number of participants, random assignment to conditions can help achieve balance over time. While this method may not guarantee perfect balance at any given moment, it tends to even out as more participants are added. This is a viable option when strict balancing is less critical.
1. **Setting up separate studies**: When your conditions differ so much that they barely share components, such as different tasks or different study flows, it can be simpler to set up a separate study for each condition. This comes at the cost of increased administrative overhead (e.g., separate recruitment links, separate datasets, separate specifications).

### Q: Why does my participant data appear on the deployed site but not in my local dashboard?

A: The technical answer is that when running locally with yarn serve, reVISit prefixes all Firestore collections with dev-, while the deployed production site uses prod-. This means your local dashboard will look for data in dev-studyId and won't find data collected by the production site, which is stored under prod-studyId.

To view production data locally, run `yarn build && npx vite preview` instead of yarn serve. Note that setting NODE_ENV=production will not fix this, as the prefix is driven by Vite's import.meta.env.DEV flag, which is only set to false when running a production build.
