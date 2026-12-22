# Sharing Your Study in Papers

Once data collection is over, your study can become part of your paper: readers and reviewers can take the study themselves, look at individual stimuli, and explore the data you collected. To prepare the study for this:

- Make a [snapshot](./data-management.md#snapshots) of your data. It protects your data against later changes, while the public can still see it.
- Disable data collection, so that visitors don't add to your data.
- Enable development mode, so that visitors can use the [Study Browser](../designing-studies/testing/study-browser.md) to move freely through the study.
- Make the analysis interface public, so that visitors can see the results.

In the paper, you can link to:

- **The study,** so that readers can experience it as participants did.
- **Individual components,** for example a stimulus or a question you discuss in the text or show in a figure. Link to a component by its name in the reVISit Spec: `https://your-site/<study>/reviewer-<component name>`, for example [`https://revisit.dev/study/demo-style/reviewer-shared-form-style`](https://revisit.dev/study/demo-style/reviewer-shared-form-style). The **Browse Components** tab of the Study Browser opens components the same way, so you can copy the link from there. The component is shown on its own, outside the participant's sequence; **Next** is disabled, and nothing visitors enter is saved.
- **The analysis interface,** so that readers can explore the collected data.
- **Your reVISit Spec and stimuli,** for example the folder in your study repository or an archived copy, so that others can reuse your study design or replicate your study.

When a reader shares a study link in a messaging or social app, ReVISit builds a preview card from the study title and logo. The card is generated when the site is built, so rebuild and redeploy after changing the title or logo. If the logo is SVG, provide a raster image with the same file name and a `.png`, `.jpg`, `.jpeg`, `.gif`, or `.webp` extension for the preview; otherwise, the ReVISit logo is used.

For reuse and reproducibility, state the reVISit version your study ran on, for example “reVISit 3.1”. The header of the landing page and the analysis interface shows the version of a deployment: the release it is based on, such as `reVISit v3.1.0`, followed by the short commit hash, as in `v3.1.0 (a1b2c3d)`, when it was built from a later commit. If no release can be determined, it shows `build (a1b2c3d)`; a build that included uncommitted changes shows `build (a1b2c3d, modified)`. Link to a fixed version of your repository, such as a release tag or a commit, rather than a branch that keeps changing, and consider archiving it with a DOI, for example on [Zenodo](https://help.zenodo.org/docs/deposit/create-new-upload/) or [OSF](https://osf.io/).

If you submit to a venue that requires anonymization, such as ACM CHI, create a second deployment without identifying information for the review. For example, if your main deployment is on GitHub Pages, add an anonymous one on Netlify or Vercel. See [Deploying to a Static Website](../data-and-deployment/deploying-to-static-website.md).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    referenceLinks={[
        {name: "ReVISit Modes", url: "../../management/revisit-modes"},
        {name: "Snapshots", url: "../../management/data-management/#snapshots"}
    ]}
/>
