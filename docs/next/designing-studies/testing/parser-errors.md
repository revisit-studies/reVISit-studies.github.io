# Parser Errors and Warnings

When ReVISit parses your Study Config, it checks for issues that could prevent the study from running correctly. Errors must be fixed before the study can run. Warnings identify potential problems but do not, by themselves, prevent the study from running.

On the study's card on the landing page, the issues appear as badges that show the number of errors and warnings. A study with errors can't be started or analyzed until they are fixed. Select a badge to see the full list of messages. The badges appear when [Share Data and Make Analytics Interface Public](../../management/revisit-modes.md#share-data-and-make-analytics-interface-public) is on for the study; otherwise, the card only says that the study can't be used.

<img src={require('./img/parser-errors/study-card-errors.png').default} alt="Study card with badges for 12 errors and 2 warnings, explaining that the study can't be used until the errors are fixed" width="480" />

Selecting a badge opens the messages grouped by category. Each message names the location in the Study Config where the issue occurs, such as `/components/color-mapper/response/1/options/0/key`, and suggests how to fix it:

<img src={require('./img/parser-errors/error-list.png').default} alt="Pop-up listing two Invalid Config errors, each with a suggested fix and the location of the invalid key mapping" width="400" />

The tables below cover common issues. Actual messages may include the names of your components or other configured values.

## Errors

| Category | Message | Action |
|---|---|---|
| Invalid Config | There was an issue validating your config file | Fix the errors in your file or make sure the global config references the right file path |
| Invalid Config | Missing required properties, unsupported values, or incorrect value types | Check the reported configuration path and update the property to match the Study Config schema |
| Invalid Library Config | Library config is not valid | Fix the errors in the library config |
| Undefined Library | Library not found in imported libraries | Check the library name and make sure the library is imported correctly |
| Undefined Library | Could not find library | Make sure the library is in the correct location |
| Undefined Base Component | Base component is not defined in baseComponents object | Add the base component to the baseComponents object |
| Undefined Base Component | Base component is not defined in baseComponents object in library | Add the base component to the baseComponents object |
| Undefined Component | Component is not defined in components object | Add the component to the components object |
| Undefined Component | Unresolved path | Make sure the React component exists under `src/public/` and that its `path` is relative to `src/public/`, not `public/` |
| Sequence Validation | Component is a base component and cannot be used in the sequence | Remove the base component from the sequence |
| Sequence Validation | Sequence not found in library| Check the sequence name |
| Sequence Validation | Conditional URL parameter assignment cannot be combined with random or latinSquare sequence ordering | Use fixed ordering when using conditional blocks, or remove conditional blocks |
| Skip Validation | Skip target does not occur after the skip block it is used in | Add the target to the sequence after the skip block |

### Unresolved React component paths

ReVISit checks React component paths that can be determined before the study runs, including paths defined in `baseComponents`, inherited paths, and component-level path overrides. For example, the following component definition belongs inside `components` and expects the file at `src/public/my-study/assets/Chart.tsx`:

```json title="public/my-study/config.json"
{
  "type": "react-component",
  "path": "my-study/assets/Chart.tsx",
  "response": []
}
```

If the file cannot be found, the parser reports an **Unresolved path** error before the study starts. React component files belong under `src/public/`; most non-React assets, such as images and videos, belong under `public/`.

Paths containing runtime placeholders, such as `my-study/assets/{{chart}}.tsx`, are skipped by this file-existence check. If you use [templating](../components/templating.md) to select a React file, verify that each resulting path points to an existing file. Passing parser validation does not confirm that every dynamically selected file exists.


## Warnings

| Category | Message | Action |
|---|---|---|
| Sequence Validation | Sequence has an empty components array | Remove empty components block |
| Unused Component | Component is defined in components object but not used deterministically in the sequence | Remove the component from the components object or add it to the sequence |
| Response Validation | Button auto-advance is enabled on a component with multiple answerable questions | Use button auto-advance only when the component has one answerable question. See [Advancing Automatically After a Selection](../responses/forms.md#advancing-automatically-after-a-selection) |
| Disabled Sidebar | Component uses sidebar locations but sidebar is disabled | Enable the sidebar or move the location to belowStimulus or aboveStimulus. Instructions default to the sidebar unless `instructionLocation` is set; set it to `aboveStimulus` to show instructions above the stimulus. |
| Empty Sidebar | The sidebar is enabled but no component puts content in it | Set `uiConfig.withSidebar` to `false`, or add sidebar instructions, responses, or navigation buttons. See [Sidebar Configuration](../responses/forms.md#showing-questions-in-the-sidebar) |
| Default Contact Email | The contact email is set to the default value `contact@revisit.dev`. Please update it to your own email address | Update the contactEmail field in uiConfig to your own email address |
| Local Storage Deployment | This study stores participant data in each participant's own browser (local storage), so the study designer cannot collect it. Local storage is only meant for development on localhost | Set VITE_STORAGE_ENGINE to firebase or supabase before deploying the study. See [Local storage deployment](#local-storage-deployment) |
| Default Firebase Config | This study is connected to ReVISit's default Firebase project. Participant data may not be saved to a backend controlled by the study designer | Set VITE_FIREBASE_CONFIG to a Firebase project controlled by the study designer or choose another storage engine. See [Default Firebase or Supabase project](#default-firebase-or-supabase-project) |
| Default Supabase Config | This study is connected to ReVISit's default Supabase project. Participant data may not be saved to a backend controlled by the study designer | Set VITE_SUPABASE_URL to a Supabase project controlled by the study designer or choose another storage engine. See [Default Firebase or Supabase project](#default-firebase-or-supabase-project) |

### Default contact email

The default contact email warning is suppressed on recognized local development hosts, such as `localhost`. Even if no warning appears during local testing, set `uiConfig.contactEmail` to your study team's address before collecting data. See [Set a Contact Email for Error Pages](#set-a-contact-email-for-error-pages).

### Local storage deployment

This warning appears when `VITE_STORAGE_ENGINE` in your `.env` file is set to `localStorage` and the study is opened from a host other than a local development host, such as `localhost` or `127.0.0.1`. With local storage, each participant's answers stay in their own browser, so you can't collect them. The warning is not shown while you develop locally. It appears on every study in the deployment, and the study page also shows an orange **Local Storage** badge in the top bar.

To fix it, set up [Firebase](../../data-and-deployment/firebase/setup.md) or [Supabase](../../data-and-deployment/supabase/setup.md), set `VITE_STORAGE_ENGINE` to `firebase` or `supabase`, and deploy again.

### Default Firebase or Supabase project

The `.env` file in the template and study repositories contains connection settings for reVISit's own Firebase project and Supabase server. If you switch `VITE_STORAGE_ENGINE` to `firebase` or `supabase` but keep these settings, your participants' data is sent to the reVISit team's project instead of yours. These warnings appear when a deployed study still uses the default `VITE_FIREBASE_CONFIG` or `VITE_SUPABASE_URL`. They are not shown on local development hosts, such as `localhost`, or on reVISit's own sites.

To fix it, set up your own [Firebase](../../data-and-deployment/firebase/setup.md) or [Supabase](../../data-and-deployment/supabase/setup.md) project, replace the connection settings in your `.env` file, and deploy again.

## After the Config Loads

Parser validation checks your configuration, but it does not verify that every stimulus asset can load successfully when the study runs.

If a stimulus shows **404** or **Next** stays disabled, see [Missing Stimulus Files](./missing-stimulus-files.md).

### A Study URL Shows 404

A **404** page can mean that the study ID is unknown or the link points to an invalid step. This includes malformed or out-of-range steps, reviewer links to nonexistent components, and invalid dynamic-block iteration links. Unknown studies or tabs in the analysis interface also show **404**.

Check the study ID and configuration `path` in `public/global.json`; see [Registering the Study](../../getting-started/your-first-study.md#registering-the-study). Open the study's entry URL and use its navigation controls instead of editing individual step links. For reviewer links, check that the component still exists in `components`. For analysis links, select the study and an available tab from the interface.

If the study ID is recognized but its configuration file cannot be fetched or validated, ReVISit reports a configuration loading or validation error. Check the file path and the reported parser errors in that case.

### Set a Contact Email for Error Pages

Set `uiConfig.contactEmail` to an address monitored by your study team. ReVISit displays it as a clickable email link on invalid-step pages and missing-resource pages such as missing images, Markdown, videos, help content, and custom response modules.

This partial Study Config shows the field to update inside your existing `uiConfig`. Keep the other settings and replace `contact@revisit.dev` with your team's address.

```json title="public/study-name/config.json"
{
  "uiConfig": {
    "contactEmail": "contact@revisit.dev"
  }
}
```

An unknown study ID has no Study Config from which to read an email address, so its **404** page shows general contact guidance without an email link. Empty or unavailable email values also omit the link. Participants should check the study link they received and contact the study team using the displayed email or the contact details in their invitation.

Before collecting data, temporarily reference a missing image in a local test copy of your study. Confirm that its **404** message displays the intended email link, then restore the correct image path.
