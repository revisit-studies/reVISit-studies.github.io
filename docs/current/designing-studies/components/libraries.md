# ReVISit Libraries

We provide predefined **libraries** of study components and validated questionnaires for visualization and HCI. These libraries are easy to integrate into your study configurations as individual components or sequences of components.

We currently provide libraries for:

- basic checks, such as microphone checks
- usability and user workload assessments
- visualization literacy checks
- visualization quality metrics
- a provenance-tracked drawing canvas
- webcam recording

You can find details [below](#available-libraries).

:::info
When we mention “library” here, we are not referring to external libraries like NPM packages. If you'd like to use an NPM package in your study, you will need to create a React component that incorporates the package and reference that component in your study configuration.
:::

## Using Libraries in Your Study

Using libraries is simple. You can import the library into your study and then use the components and/or whole sequences that are provided by the library.

The libraries are in [`public/libraries`](https://github.com/revisit-studies/study/tree/main/public/libraries) folder in your study. The folder name corresponds to the library's `name`. Below are the steps for using a library.

### Step 1: Import the Library

To import a library, add its name to the `importedLibraries` top-level field of your study's config. For example:

```json title="public/study-name/config.json"
"components": {
  ...
},
"importedLibraries": [
  // Add the library names you want to import, e.g. "vlat"
  "mic-check",
  "vlat"
]
```

### Step 2: Use Components and Sequences

Libraries expose one or multiple “components” and possibly also “sequences” – predefined collections of components. You can use its components and sequences in the `sequence` section of your study configuration. The format for referencing components and sequences is:

- **Components**: `$libraryName.components.componentName`
- **Sequences**: `$libraryName.sequences.sequenceName`

:::info
In older study configs, you may see `.co.` and `.se.` used as shorthand for `.components.` and `.sequences.`. These shortcuts are still supported for backward compatibility, but `.components.` and `.sequences.` are the recommended forms and should be used in all new configs.
:::

For example:

```json title="public/study-name/config.json"
"sequence": {
  // Configuration of the sequence for your study
  "components": [
    // List the components used in your study
    "$mic-check.components.audioTest",
    "$vlat.sequences.full"
  ]
}
```

## Modifying Components in Existing Libraries

You can modify library components in your study configuration via [inheritance](../../../getting-started/how-does-it-work/#base-components-and-inheritance). Import a library with `importedLibraries`, then create a local component that inherits from a library component using `baseComponent`. Any attributes you specify will overwrite the original attributes from the library. Libraries are located at `public/libraries/library-name/config.json`.

Here's an example adding a new `instruction` to the `mini-vlat` library's `treemap` component:

```json title="public/study-name/config.json"
"importedLibraries": ["mini-vlat"],
"components": {
  "mini-vlat-treemap-modified": {
      "baseComponent": "$mini-vlat.components.treemap",
      "instruction": "new instruction"
  }
},
"sequence": {
  "order": "fixed",
  "components": [
    "mini-vlat-treemap-modified",
    ...
  ]
}
```

Here's another example overriding the sidebar setting:

```json title="public/study-name/config.json"
"importedLibraries": ["sam"],
"components": {
  "sam-pleasure-no-sidebar": {
    "baseComponent": "$sam.components.pleasure",
    "withSidebar": false,
    "nextButtonLocation": "belowStimulus"
  }
},
"sequence": {
  "order": "fixed",
  "components": ["sam-pleasure-no-sidebar"]
}
```

Inherited values can be changed at the component level, such as `withSidebar`, `nextButtonLocation`, and `instructionLocation`.

## Creating your Own Libraries

Beyond the libraries we provide, you can also define your own libraries in your study.

A natural starting point for creating libraries is if you find yourself creating components that could be re-used across your own studies, or be shared with the broader community. Let's say you have two custom created components, `A.tsx` and `B.tsx`, and you want to turn them into a library.

Suppose you create a new library called `my-library`:

1. **Add the library config.** Create `public/libraries/my-library/config.json`, following [LibraryConfig](https://revisit.dev/docs/typedoc/interfaces/LibraryConfig/). Define the library's `components` and `sequences`. Put images and other assets in `public/libraries/my-library/assets/`. If the library uses React components, such as `A.tsx` and `B.tsx`, put them in `src/public/libraries/my-library/assets/`, since React component paths are relative to `src/public/`.
2. **Describe the library.** Add a clear `description` to the library config, and optionally longer Markdown text in `additionalDescription`. When the library is based on published work, also add:
    - `reference`: the citation in IEEE reference style.
    - `doi`: the bare DOI, such as `10.1016/0005-7916(94)90063-9`, without a `doi:` prefix or `https://doi.org/`.
    - `externalLink`: the canonical project or supporting website.

    Check these values against the original source and make sure each `doi` and `externalLink` resolves.
3. **Generate the example study.** Run `yarn generate-library-examples`. For each library that doesn't have an example study yet, the script creates `public/library-my-library/` with a `config.json` that imports the library and shows an introduction page. It also regenerates the library documentation, including the introduction page `public/library-my-library/assets/my-library.md`, from the library config. Existing example studies are left unchanged, apart from this Markdown file.
4. **Finish the example study.** In `public/library-my-library/config.json`:
    - Give the study a readable title in the `ACRONYM: Full Name` form, such as `SAM: Self-Assessment Manikin`, and use the same title as the first heading of `assets/my-library.md`. Edit the library config, not this Markdown file, to change the rest of the page: the next run of the script overwrites everything but the title.
    - Add the library's components or sequences to the `sequence`, for example `"$my-library.sequences.full"`.
    - Keep `"withSidebar": false` unless the library places content in the sidebar, for example responses with `"location": "sidebar"`.
5. **Register the example study** in `public/global.json`, as described in [Registering the Study](../../getting-started/your-first-study.md#registering-the-study).

See the [SAM library](https://github.com/revisit-studies/study/tree/dev/public/libraries/sam) and its [example study](https://github.com/revisit-studies/study/tree/dev/public/library-sam) for a complete example.

We are happy to **accept community contributions for libraries!** If you have a library that you think would be useful for others, please reach out to us and we will help you merge it into our repository.

## Available Libraries

Below is a list of libraries and descriptions we provide at the moment.

Check out the [repository](https://github.com/revisit-studies/study/tree/main/public/libraries) for details.

When using these libraries, please ensure that you properly cite the original sources in your work.

### Libraries supporting and extending reVISit functionality

#### Microphone Check

[`mic-check`](../../../libraries/mic-check) – Tests whether participants' microphone is working properly

#### Screen Recording

[`screen-recording`](../../../libraries/screen-recording) – Records participants' screen

#### Webcam Recording

[`webcam-recording`](../../recording/record-screen#turning-on-screen-and-webcam-recording) – Records participants' webcam

#### Virtual Chinrest

[`virtual-chinrest`](../../../libraries/virtual-chinrest) – Controls participants' viewing distance using a Virtual Chinrest

:::note[Reference]
Q. Li, S. J. Joo, J. D. Yeatman, and K. Reinecke, “Controlling for participants' viewing distance in large-scale, psychophysical online experiments using a virtual chinrest,” _Scientific Reports_, vol. 10, no. 1, pp. 1–11, 2020, doi: 10.1038/s41598-019-57204-1.
:::

#### Drawing

[`drawing`](../../../libraries/drawing) – Provides a freehand drawing canvas with participant replay support


### Questionnaires

#### Color Blindness

[`color-blindness`](../../../libraries/color-blindness/) – The Ishihara Color Blindness Test

:::note[Reference]
Images from [Ishihara Color Test](https://www.colour-blindness.com/colour-blindness-tests/ishihara-colour-test-plates/)
:::

#### Demographics

[`demographics`](../../../libraries/demographics) – Collects participant demographic information


#### Usability and User Workload

##### NASA-TLX

[`nasa-tlx`](../../../libraries/nasa-tlx) – NASA-TLX: The NASA Task Load Index (TLX) questionnaire for measuring perceived workload

:::note[Reference]
S. G. Hart and L. E. Staveland, “Development of NASA-TLX (Task Load Index): Results of empirical and theoretical research,” in _Advances in Psychology_, vol. 52, Amsterdam, The Netherlands: North-Holland, 1988, pp. 139–183, doi: 10.1016/S0166-4115(08)62386-9.
:::

##### QUIS

[`quis`](../../../libraries/quis) – QUIS: The Questionnaire for User Interaction Satisfaction

:::note[Reference]
J. P. Chin, V. A. Diehl, and K. L. Norman, “Development of an instrument measuring user satisfaction of the human-computer interface,” in _Proceedings of the SIGCHI Conference on Human Factors in Computing Systems_, New York, NY, USA: Association for Computing Machinery, 1988, pp. 213–218, doi: 10.1145/57167.57203.
:::

:::note[Reference]
J. P. Chin, K. L. Norman, and B. Shneiderman, “Subjective user evaluation of CF PASCAL programming tools,” _Technical Report CAR-TR-304_, Human-Computer Interaction Laboratory, Center for Automation Research, University of Maryland, College Park, MD, USA, 1987.
:::

:::note[Reference]
B. D. Harper and K. L. Norman, “Improving user satisfaction: The Questionnaire for User Interaction Satisfaction Version 5.5,” in _Proceedings of the First Annual Mid-Atlantic Human Factors Conference_, Virginia Beach, VA, USA, 1993, pp. 224–228.
:::

##### SAM

[`sam`](../../../libraries/sam) – SAM: The Self-Assessment Manikin for measuring the affective reaction

:::note[Reference]
M. M. Bradley and P. J. Lang, “Measuring emotion: The Self-Assessment Manikin and the semantic differential,” _Journal of Behavior Therapy and Experimental Psychiatry_, vol. 25, no. 1, pp. 49–59, 1994, doi: 10.1016/0005-7916(94)90063-9.
:::

##### SMEQ

[`smeq`](../../../libraries/smeq) – SMEQ: The Subjective Mental Effort Questionnaire

:::note[Reference]
F. R. H. Zijlstra and L. Van Doorn, “The construction of a scale to measure perceived effort,” Delft University of Technology, Delft, The Netherlands, 1985.
:::

##### SUS

[`sus`](../../../libraries/sus) – SUS: The System Usability Scale

:::note[Reference]
J. Brooke, “SUS: A 'quick and dirty' usability scale,” in _Usability Evaluation in Industry_, P. W. Jordan et al., Eds. London, U.K.: Taylor & Francis, 1996, pp. 207–212, doi: 10.1201/9781498710411-35.
:::

##### UEQ

[`ueq`](../../../libraries/ueq) – UEQ: The User Experience Questionnaire. The full questionnaire has 26 bipolar 1–7 matrix rows.

:::note[Reference]
B. Laugwitz, T. Held, and M. Schrepp, “Construction and evaluation of a user experience questionnaire,” in _USAB 2008_, LNCS 5298, pp. 63–76, 2008, doi: 10.1007/978-3-540-89350-9_6.
:::

##### UEQ-S

[`ueq-s`](../../../libraries/ueq-s) – UEQ-S: The Short User Experience Questionnaire. The short questionnaire has 8 bipolar 1–7 matrix rows.

:::note[Reference]
M. Schrepp, A. Hinderks, and J. Thomaschewski, “Design and evaluation of a short version of the User Experience Questionnaire (UEQ-S),” _International Journal of Interactive Multimedia and Artificial Intelligence_, vol. 4, no. 6, pp. 103–108, Sep. 2017, doi: 10.9781/ijimai.2017.09.001.
:::

##### UMUX

[`umux`](../../../libraries/umux) – UMUX: The Usability Metric for User Experience

:::note[Reference]
K. Finstad, “The usability metric for user experience,” _Interacting with Computers_, vol. 22, no. 5, pp. 323–327, Sep. 2010, doi: 10.1016/j.intcom.2010.04.004.
:::

##### UMUX-Lite

[`umux-lite`](../../../libraries/umux-lite) – UMUX-Lite: A shorter version of the Usability Metric for User Experience

:::note[Reference]
J. R. Lewis, B. S. Utesch, and D. E. Maher, “UMUX-LITE: When there's no time for the SUS,” in _Proceedings of the SIGCHI Conference on Human Factors in Computing Systems_, Paris, France, 2013, pp. 2099–2102, doi: 10.1145/2470654.2481287.
:::

#### Visual Literacy

##### A-VLAT

[`adaptive-vlat`](../../../libraries/adaptive-vlat) – A-VLAT: A short, adaptive visualization literacy test

:::note[Reference]
Y. Cui, L. W. Ge, Y. Ding, F. Yang, L. Harrison, and M. Kay, “Adaptive assessment of visualization literacy,” _IEEE Transactions on Visualization and Computer Graphics_, vol. 30, no. 1, pp. 628–637, Jan. 2024, doi: 10.1109/TVCG.2023.3327165.
:::

##### Berlin Numeracy

[`berlin-num`](../../../libraries/berlin-num) – The Berlin Numeracy Test

:::note[Reference]
E. T. Cokely, M. Galesic, E. Schulz, S. Ghazal, and R. Garcia-Retamero, “Measuring risk literacy: The Berlin Numeracy Test,” _Judgment and Decision Making_, vol. 7, no. 1, pp. 25–47, Jan. 2012, doi: 10.1017/S1930297500001819.
:::

##### CALVI

[`calvi`](../../../libraries/calvi) – CALVI: The Critical Thinking Assessment for Literacy in Visualizations

:::note[Reference]
L. W. Ge, Y. Cui, and M. Kay, “CALVI: Critical thinking assessment for literacy in visualizations,” in _Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems_, Hamburg, Germany, 2023, Art. no. 815, pp. 1–18, doi: 10.1145/3544548.3581406.
:::

##### Graph Literacy

[`graph-literacy-scale`](../../../libraries/graph-literacy-scale) – The Graph Literacy Scale

:::note[Reference]
M. Galesic and R. Garcia-Retamero, “Graph literacy: A cross-cultural comparison,” _Medical Decision Making_, vol. 31, no. 3, pp. 444–457, May–Jun. 2011, doi: 10.1177/0272989X10373805.
:::

##### Mini-VLAT

[`mini-vlat`](../../../libraries/mini-vlat) – Mini-VLAT: A shorter version of VLAT designed for efficient assessment of visualization literacy

:::note[Reference]
S. Pandey and A. Ottley, “Mini-VLAT: A short and effective measure of visualization literacy,” _Computer Graphics Forum_, vol. 42, no. 3, pp. 1–11, Jun. 2023, doi: 10.1111/cgf.14809.
:::

##### VLAT

[`vlat`](../../../libraries/vlat) – VLAT: The Visualization Literacy Assessment Test

:::note[Reference]
S. Lee, S.-H. Kim, and B. C. Kwon, “VLAT: Development of a visualization literacy assessment test,” _IEEE Transactions on Visualization and Computer Graphics_, vol. 23, no. 1, pp. 551–560, Jan. 2017, doi: 10.1109/TVCG.2016.2598920.
:::

#### Visualization Quality Metrics

##### BeauVis

[`beauvis`](../../../libraries/beauvis) – BeauVis: A scale for assessing the aesthetic pleasure of visualizations

:::note[Reference]
T. He, P. Isenberg, R. Dachselt, and T. Isenberg, “BeauVis: A validated scale for measuring the aesthetic pleasure of visual representations,” _IEEE Transactions on Visualization and Computer Graphics_, pp. 1–11, 2022, doi: 10.1109/TVCG.2022.3209390.
:::

##### PREVis

[`previs`](../../../libraries/previs) – PREVis: A questionnaire for evaluating the perceived readability of visualizations

:::note[Reference]
A.-F. Cabouat, T. He, P. Isenberg, and T. Isenberg, “PREVis: Perceived readability evaluation for visualizations,” _IEEE Transactions on Visualization and Computer Graphics_, vol. 31, no. 1, pp. 1083–1093, Jan. 2025, doi: 10.1109/TVCG.2024.3456318.
:::

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "A-VLAT Demo", url: "https://revisit.dev/study/library-adaptive-vlat/"},
    {name: "Beauvis Demo", url: "https://revisit.dev/study/library-beauvis/"},
    {name: "Berlin Numeracy Demo", url: "https://revisit.dev/study/library-berlin-num/"},
    {name: "CALVI Demo", url: "https://revisit.dev/study/library-calvi/"},
    {name: "Color Blindness Demo", url: "https://revisit.dev/study/library-color-blindness/"},
    {name: "Demographics Demo", url: "https://revisit.dev/study/library-demographics/"},
    {name: "Drawing Demo", url: "https://revisit.dev/study/library-drawing/"},
    {name: "Graph Literacy Demo", url: "https://revisit.dev/study/library-graph-literacy-scale/"},
    {name: "Mic Check Demo", url: "https://revisit.dev/study/library-mic-check/"},
    {name: "Mini VLAT Demo", url: "https://revisit.dev/study/library-mini-vlat/"},
    {name: "NASA TLX Demo", url: "https://revisit.dev/study/library-nasa-tlx/"},
    {name: "PREVis Demo", url: "https://revisit.dev/study/library-previs/"},
    {name: "QUIS Demo", url: "https://revisit.dev/study/library-quis/"},
    {name: "SAM Demo", url: "https://revisit.dev/study/library-sam/"},
    {name: "Screen Recording Demo", url: "https://revisit.dev/study/library-screen-recording/"},
    {name: "SMEQ Demo", url: "https://revisit.dev/study/library-smeq/"},
    {name: "SUS Demo", url: "https://revisit.dev/study/library-sus/"},
    {name: "UEQ Demo", url: "https://revisit.dev/study/library-ueq/"},
    {name: "UEQ-S Demo", url: "https://revisit.dev/study/library-ueq-s/"},
    {name: "UMUX Demo", url: "https://revisit.dev/study/library-umux/"},
    {name: "UMUX Lite Demo", url: "https://revisit.dev/study/library-umux-lite/"},
    {name: "Virtual Chinrest Demo", url: "https://revisit.dev/study/library-virtual-chinrest/"},
    {name: "Webcam Recording Demo", url: "https://revisit.dev/study/library-webcam-recording/"},
    {name: "VLAT Demo", url: "https://revisit.dev/study/library-vlat/"}
  ]}
  codeLinks={[
    {name: "A-VLAT Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-adaptive-vlat/"},
    {name: "Beauvis Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-beauvis"},
    {name: "Berlin Numeracy Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-berlin-num"},
    {name: "CALVI Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-calvi"},
    {name: "Color Blindness Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-color-blindness"},
    {name: "Demographics Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-demographics"},
    {name: "Drawing Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-drawing/"},
    {name: "Graph Literacy Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-graph-literacy-scale/"},
    {name: "Mic Check Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-mic-check"},
    {name: "Mini VLAT Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-mini-vlat"},
    {name: "NASA TLX Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-nasa-tlx"},
    {name: "PREVis Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-previs"},
    {name: "QUIS Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-quis/"},
    {name: "SAM Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-sam/"},
    {name: "Screen Recording Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-screen-recording/"},
    {name: "SMEQ Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-smeq/"},
    {name: "SUS Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-sus"},
    {name: "UEQ Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-ueq"},
    {name: "UEQ-S Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-ueq-s"},
    {name: "UMUX Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-umux/"},
    {name: "UMUX Lite Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-umux-lite/"},
    {name: "Virtual Chinrest Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-virtual-chinrest"},
    {name: "Webcam Recording Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-webcam-recording/"},
    {name: "VLAT Code", url: "https://github.com/revisit-studies/study/tree/main/public/library-vlat"}
  ]}
  referenceLinks={[
    {name: "A-VLAT Library", url:"../../../libraries/adaptive-vlat/"},
    {name: "Beauvis Library", url:"../../../libraries/beauvis/"},
    {name: "Berlin Numeracy Library", url:"../../../libraries/berlin-num/"},
    {name: "CALVI Library", url:"../../../libraries/calvi/"},
    {name: "Color Blindness Library", url:"../../../libraries/color-blindness/"},
    {name: "Demographics Library", url:"../../../libraries/demographics/"},
    {name: "Drawing Library", url: "../../../libraries/drawing/"},
    {name: "Graph Literacy Library", url:"../../../libraries/graph-literacy-scale/"},
    {name: "Library Config", url: "../../../typedoc/interfaces/LibraryConfig"},
    {name: "Mic Check Library", url:"../../../libraries/mic-check/"},
    {name: "Mini VLAT Library", url:"../../../libraries/mini-vlat/"},
    {name: "NASA TLX Library", url:"../../../libraries/nasa-tlx/"},
    {name: "PREVis Library", url:"../../../libraries/previs/"},
    {name: "QUIS Library", url:"../../../libraries/quis/"},
    {name: "SAM Library", url:"../../../libraries/sam/"},
    {name: "Screen Recording Library", url:"../../../libraries/screen-recording/"},
    {name: "SMEQ Library", url:"../../../libraries/smeq/"},
    {name: "SUS Library", url:"../../../libraries/sus/"},
    {name: "UEQ Library", url:"../../../libraries/ueq/"},
    {name: "UEQ-S Library", url:"../../../libraries/ueq-s/"},
    {name: "UMUX Library", url:"../../../libraries/umux/"},
    {name: "UMUX Lite Library", url:"../../../libraries/umux-lite/"},
    {name: "Virtual Chinrest Library", url:"../../../libraries/virtual-chinrest"},
    {name: "Webcam Recording Library", url: "../../../libraries/webcam-recording/"},
    {name: "VLAT Library", url:"../../../libraries/vlat/"}
  ]}
/>
