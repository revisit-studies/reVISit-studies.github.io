# Missing Stimulus Files

When reVISit can't load a component's file, it shows an inline **404** message with the file's path and keeps **Next** disabled. This applies to Markdown files, images, videos, embedded HTML or websites, React stimuli, and Vega specifications loaded from a file. It covers the file reVISit loads for the component, not images or data files that your own HTML or React code loads.

[Parser errors and warnings](./parser-errors.md) check your reVISit Spec, but not whether every file exists, so a missing file usually shows up only when you take the study.

## Fixing a Missing File

1. Compare the path in the error message with the component's `path`. If you use [templating](../components/templating.md), check the resulting path for the affected trial.
2. Confirm that the file exists, including matching capitalization. Hosted studies usually have case-sensitive paths, even when your computer doesn't. Local Markdown, image, video, HTML, and Vega paths are relative to `public/`; React stimulus paths are relative to `src/public/`.
3. For a hosted study, confirm that the file was deployed. For external content, check that the URL works and that the provider allows embedding.
4. Correct the file or path, rebuild and redeploy if needed, then reload the page and confirm that the stimulus appears and **Next** becomes available.

## External Content

Browsers don't report every loading failure for websites embedded from another domain. **Next** may become available even if an external website shows an error or a blank page, so preview it in the deployed study before collecting data. YouTube and Vimeo videos use the readiness and error signals of their players.

To show participants whom to contact when something goes wrong, see [Set a Contact Email for Error Pages](./parser-errors.md#set-a-contact-email-for-error-pages).
