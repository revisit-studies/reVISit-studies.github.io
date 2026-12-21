# WebsiteComponent

Defined in: [parser/types.ts:1643](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1643)

The WebsiteComponent interface is used to define the properties of a website component. A WebsiteComponent is used to render an iframe with a website inside of it. This can be used to display an external website or an html file that is located in the public folder.
```json
{
  "type": "website",
  "path": "<study-name>/assets/website.html"
}
```

To pass a data from the config to the website, you can use the `parameters` field as below:

```json
{
  "type": "website",
  "path": "<study-name>/website.html",
  "parameters": {
    "barData": [0.32, 0.01, 1.2, 1.3, 0.82, 0.4, 0.3]
  },
  "response": [
    {
      "id": "barChart",
      "prompt": "Your selected answer:",
      "location": "belowStimulus",
      "type": "reactive"
    }
  ]
}
```
In the `website.html` file, by including `revisit-communicate.js`, you can use the `Revisit.onDataReceive` method to retrieve the data, and `Revisit.postAnswers` to send the user's responses back to the reVISit as shown in the example below:

```html
<script src="../../revisitUtilities/revisit-communicate.js"></script>
<script>
Revisit.onDataReceive((data) => {
    const barData = data['barData'];
    ...
  });

  // Call out that 'barChart' needs to match ID in 'response' object
  Revisit.postAnswers({ barChart: userAnswer });
  </script>
```

If the html website implements Trrack provenance tracking, create the instance through `Revisit.createTrrack`. reVISit subscribes before returning the instance and automatically reports apply, undo, redo, and other traversals.

```ts
const trrack = Revisit.createTrrack({
    initializeTrrack,
    initialState,
    registry
  });
```

As an alternative to passing data over `Revisit.onDataReceive`, you can set `templated` to true. The HTML file is then fetched and compiled as a Handlebars template before it is rendered, exactly like a markdown component's file, so `parameters` (and the `{{REVISIT.*}}` data frame and the `lookupAnswers`, `lookupParameters`, and `lookupCorrectAnswer` helpers and their `Rel` forms) can be substituted directly into the markup:

```json
{
  "type": "website",
  "path": "<study-name>/assets/chart.html",
  "templated": true,
  "parameters": {
    "country": "France",
    "barData": "[0.32,0.01,1.2]"
  }
}
```

```html
<h1>Capital of {{country}}</h1>
<script>
  // barData is a pre-serialized JSON string. Triple braces preserve it without HTML escaping.
  // Only insert trusted parameters this way, never participant answers.
  const barData = {{{barData}}};
</script>
```

A few things to know about templated websites:
- The file is rendered from its compiled contents rather than from its URL, so it is compiled once when the trial loads and is not re-compiled as answers change.
- Relative paths inside the file (scripts, stylesheets, images) keep working; reVISit injects a `<base>` tag pointing at the file's folder.
- `revisit-communicate.js` keeps working, but the file must reference the shared `revisitUtilities/revisit-communicate.js` rather than an old vendored copy of it.
- `templated` is ignored when `path` points at an external website.

## Extends

- [`BaseIndividualComponent`](BaseIndividualComponent.md)

## Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="allowfailedtraining"></a> `allowFailedTraining?` | `boolean` | Allow continuing with incorrect answers after attempts are exhausted. Overrides uiConfig.allowFailedTraining. Defaults to true. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`allowFailedTraining`](BaseIndividualComponent.md#allowfailedtraining) | [parser/types.ts:1446](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1446) |
| <a id="allowpauserecording"></a> `allowPauseRecording?` | `boolean` | Whether participants can pause and resume all active recordings from the header. If present, will override the allow pause recording setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`allowPauseRecording`](BaseIndividualComponent.md#allowpauserecording) | [parser/types.ts:1456](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1456) |
| <a id="capturegamepad"></a> `captureGamepad?` | `boolean` | Whether or not to capture game controller input into windowEvents. If present, will override the capture gamepad setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`captureGamepad`](BaseIndividualComponent.md#capturegamepad) | [parser/types.ts:1458](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1458) |
| <a id="clicktorecord"></a> `clickToRecord?` | `boolean` | Enables a click-and-hold microphone button instead of continuous recording. When true, audio is muted by default and is recorded only while the button is held. When false, recording starts immediately and can be paused/resumed via the microphone button. Defaults to false. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`clickToRecord`](BaseIndividualComponent.md#clicktorecord) | [parser/types.ts:1450](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1450) |
| <a id="colormode"></a> `colorMode?` | `"light"` \| `"dark"` | The iframe's color scheme. Defaults to the study's color mode. The embedded page must support color schemes. | - | [parser/types.ts:1648](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1648) |
| <a id="correctanswer"></a> `correctAnswer?` | [`Answer`](Answer.md)[] | The correct answer to the component. This is used for training trials where the user is shown the correct answer after a guess. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`correctAnswer`](BaseIndividualComponent.md#correctanswer) | [parser/types.ts:1392](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1392) |
| <a id="description"></a> `description?` | `string` | The description of the component. This is used to identify and provide additional information for the component in the admin panel. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`description`](BaseIndividualComponent.md#description) | [parser/types.ts:1396](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1396) |
| <a id="enumeratequestions"></a> `enumerateQuestions?` | `boolean` | Whether to prepend questions with their index (+ 1). This should only be used when all questions are in the same location, e.g. all are in the side bar. If present, will override the enumeration of questions setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`enumerateQuestions`](BaseIndividualComponent.md#enumeratequestions) | [parser/types.ts:1460](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1460) |
| <a id="helptextpath"></a> `helpTextPath?` | `string` | The path to the help text file. This is displayed when a participant clicks help. Markdown is supported. If present, will override the help text path set in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`helpTextPath`](BaseIndividualComponent.md#helptextpath) | [parser/types.ts:1414](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1414) |
| <a id="hidecheckanswerbutton"></a> `hideCheckAnswerButton?` | `boolean` | Hide the Check Answer button and grade answers on Next instead. Defaults to false. Feedback must be enabled by provideFeedback or answer-level feedback. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`hideCheckAnswerButton`](BaseIndividualComponent.md#hidecheckanswerbutton) | [parser/types.ts:1442](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1442) |
| <a id="hidenextbutton"></a> `hideNextButton?` | `boolean` | Hide the Next button. Defaults to false. Keyboard navigation is controlled separately by nextOnEnter. An auto-advance trial may still show Next when manual navigation is needed. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`hideNextButton`](BaseIndividualComponent.md#hidenextbutton) | [parser/types.ts:1430](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1430) |
| <a id="instruction"></a> `instruction?` | `string` | The instruction of the component. This is used to identify and provide additional information for the component in the admin panel. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`instruction`](BaseIndividualComponent.md#instruction) | [parser/types.ts:1408](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1408) |
| <a id="instructionlocation"></a> `instructionLocation?` | [`ConfigResponseBlockLocation`](../type-aliases/ConfigResponseBlockLocation.md) | The location of the instructions. If present, will override the instruction location setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`instructionLocation`](BaseIndividualComponent.md#instructionlocation) | [parser/types.ts:1410](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1410) |
| <a id="meta"></a> `meta?` | `Record`\<`string`, `unknown`\> | The meta data for the component. This is used to identify and provide additional information for the component in the admin panel. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`meta`](BaseIndividualComponent.md#meta) | [parser/types.ts:1394](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1394) |
| <a id="nextbuttonalignment"></a> `nextButtonAlignment?` | [`NextButtonAlignment`](../type-aliases/NextButtonAlignment.md) | The horizontal alignment of the navigation action group. If present, will override the alignment setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextButtonAlignment`](BaseIndividualComponent.md#nextbuttonalignment) | [parser/types.ts:1422](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1422) |
| <a id="nextbuttonautoadvancetime"></a> `nextButtonAutoAdvanceTime?` | `number` | The time in milliseconds after which the participant is automatically advanced to the next component without saving answers from the current component. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextButtonAutoAdvanceTime`](BaseIndividualComponent.md#nextbuttonautoadvancetime) | [parser/types.ts:1428](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1428) |
| <a id="nextbuttonautoadvancewarningmessage"></a> `nextButtonAutoAdvanceWarningMessage?` | `string` | The warning message shown before auto-advance. Include `{seconds}` to interpolate the remaining number and `{unit}` to interpolate `second`/`seconds`. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextButtonAutoAdvanceWarningMessage`](BaseIndividualComponent.md#nextbuttonautoadvancewarningmessage) | [parser/types.ts:1434](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1434) |
| <a id="nextbuttonautoadvancewarningtime"></a> `nextButtonAutoAdvanceWarningTime?` | `number` | The time in milliseconds before auto-advance when the warning message is shown. Defaults to 30000. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextButtonAutoAdvanceWarningTime`](BaseIndividualComponent.md#nextbuttonautoadvancewarningtime) | [parser/types.ts:1432](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1432) |
| <a id="nextbuttondisabletime"></a> `nextButtonDisableTime?` | `number` | The time in milliseconds to wait before the next button is disabled. If present, will override the next button disable time setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextButtonDisableTime`](BaseIndividualComponent.md#nextbuttondisabletime) | [parser/types.ts:1426](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1426) |
| <a id="nextbuttonenabletime"></a> `nextButtonEnableTime?` | `number` | The time in milliseconds to wait before the next button is enabled. If present, will override the next button enable time setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextButtonEnableTime`](BaseIndividualComponent.md#nextbuttonenabletime) | [parser/types.ts:1424](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1424) |
| <a id="nextbuttonlocation"></a> `nextButtonLocation?` | [`ConfigResponseBlockLocation`](../type-aliases/ConfigResponseBlockLocation.md) | The location of the next button. If present, will override the next button location setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextButtonLocation`](BaseIndividualComponent.md#nextbuttonlocation) | [parser/types.ts:1420](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1420) |
| <a id="nextbuttontext"></a> `nextButtonText?` | `string` | The text to display on the next button. If present, will override the next button text setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextButtonText`](BaseIndividualComponent.md#nextbuttontext) | [parser/types.ts:1418](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1418) |
| <a id="nextonenter"></a> `nextOnEnter?` | `boolean` | Whether enter key should move to the next question. If present, will override the enter key setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`nextOnEnter`](BaseIndividualComponent.md#nextonenter) | [parser/types.ts:1416](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1416) |
| <a id="parameters"></a> `parameters?` | `Record`\<`string`, `unknown`\> | The parameters passed to the component. These can be used for variable substitution: in a react-component, they're available as the `parameters` prop; in this component's instruction field and its responses' prompt, secondaryText, and infoText fields, they're substituted as Handlebars variables (`{{variable}}`). The same substitution also applies inside markdown files, and inside a website component's HTML file when its `templated` field is true. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`parameters`](BaseIndividualComponent.md#parameters) | [parser/types.ts:1412](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1412) |
| <a id="path"></a> `path` | `string` | The path to the website. This should be a relative path from the public folder or could be an external website. | - | [parser/types.ts:1646](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1646) |
| <a id="previousbutton"></a> `previousButton?` | `boolean` | Whether to show the previous button. If present, will override the previous button setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`previousButton`](BaseIndividualComponent.md#previousbutton) | [parser/types.ts:1436](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1436) |
| <a id="previousbuttontext"></a> `previousButtonText?` | `string` | The text that is displayed on the previous button. If present, will override the previous button text setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`previousButtonText`](BaseIndividualComponent.md#previousbuttontext) | [parser/types.ts:1438](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1438) |
| <a id="providefeedback"></a> `provideFeedback?` | `boolean` | Enable answer checking and feedback. Explicit false disables it even with answer-level feedback. When omitted, answer-level feedback enables it before falling back to uiConfig.provideFeedback. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`provideFeedback`](BaseIndividualComponent.md#providefeedback) | [parser/types.ts:1440](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1440) |
| <a id="recordaudio"></a> `recordAudio?` | `boolean` | Whether or not we want to utilize think-aloud features. If present, will override the record audio setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`recordAudio`](BaseIndividualComponent.md#recordaudio) | [parser/types.ts:1448](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1448) |
| <a id="recordscreen"></a> `recordScreen?` | `boolean` | Override the study-wide screen recording setting for this component. Participants must share before accessing a screen-recorded task. Set this to false on introductions that should open before sharing. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`recordScreen`](BaseIndividualComponent.md#recordscreen) | [parser/types.ts:1452](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1452) |
| <a id="recordwebcam"></a> `recordWebcam?` | `boolean` | Whether or not we want to utilize webcam recording. If present, will override the record webcam setting in the uiConfig. Studies using webcam without screen capture should include the webcam permission component before this component. Studies combining webcam with screen capture should use the screen recording permission component. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`recordWebcam`](BaseIndividualComponent.md#recordwebcam) | [parser/types.ts:1454](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1454) |
| <a id="response"></a> `response` | [`Response`](../type-aliases/Response.md)[] | The responses to the component | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`response`](BaseIndividualComponent.md#response) | [parser/types.ts:1388](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1388) |
| <a id="responsedividers"></a> `responseDividers?` | `boolean` | Whether to show the response dividers. If present, will override the response dividers setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`responseDividers`](BaseIndividualComponent.md#responsedividers) | [parser/types.ts:1462](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1462) |
| <a id="responseorder"></a> `responseOrder?` | `"fixed"` \| `"random"` | The order of the responses. Defaults to 'fixed'. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`responseOrder`](BaseIndividualComponent.md#responseorder) | [parser/types.ts:1466](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1466) |
| <a id="showtitle"></a> `showTitle?` | `boolean` | Controls whether the title should be hidden in the study. If present, will override the title setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`showTitle`](BaseIndividualComponent.md#showtitle) | [parser/types.ts:1404](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1404) |
| <a id="showtitlebar"></a> `showTitleBar?` | `boolean` | Controls whether the title bar should be hidden in the study. If present, will override the title bar setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`showTitleBar`](BaseIndividualComponent.md#showtitlebar) | [parser/types.ts:1406](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1406) |
| <a id="sidebarwidth"></a> `sidebarWidth?` | `number` | The width of the left sidebar. If present, will override the sidebar width setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`sidebarWidth`](BaseIndividualComponent.md#sidebarwidth) | [parser/types.ts:1402](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1402) |
| <a id="style"></a> `style?` | [`Styles`](../type-aliases/Styles.md) | You can set styles here, using React CSSProperties, for example: `{"width": 100}` or `{"width": "50%"}` | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`style`](BaseIndividualComponent.md#style) | [parser/types.ts:1470](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1470) |
| <a id="stylesheetpath"></a> `stylesheetPath?` | `string` | The path to the external stylesheet file. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`stylesheetPath`](BaseIndividualComponent.md#stylesheetpath) | [parser/types.ts:1468](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1468) |
| <a id="templated"></a> `templated?` | `boolean` | Whether the HTML file should be compiled as a Handlebars template before it is rendered, so that `{{parameter}}` placeholders in the file are substituted. Defaults to false. Only applies to HTML files served from the study's public folder; it is ignored for external websites, which cannot be fetched and rewritten. | - | [parser/types.ts:1650](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1650) |
| <a id="trainingattempts"></a> `trainingAttempts?` | `number` | The number of training attempts allowed for the component. If present, will override the training attempts setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`trainingAttempts`](BaseIndividualComponent.md#trainingattempts) | [parser/types.ts:1444](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1444) |
| <a id="type"></a> `type` | `"website"` | - | - | [parser/types.ts:1644](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1644) |
| <a id="windoweventdebouncetime"></a> `windowEventDebounceTime?` | `number` | Debounce time in milliseconds for automatically tracked window events. If present, will override the window event debounce time setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`windowEventDebounceTime`](BaseIndividualComponent.md#windoweventdebouncetime) | [parser/types.ts:1464](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1464) |
| <a id="withprogressbar"></a> `withProgressBar?` | `boolean` | Controls whether the progress bar is rendered. If present, will override the progress bar setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`withProgressBar`](BaseIndividualComponent.md#withprogressbar) | [parser/types.ts:1398](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1398) |
| <a id="withsidebar"></a> `withSidebar?` | `boolean` | Controls whether the left sidebar is rendered at all. Required to be true if your response's location is set to sidebar for any question. If present, will override the sidebar setting in the uiConfig. | [`BaseIndividualComponent`](BaseIndividualComponent.md).[`withSidebar`](BaseIndividualComponent.md#withsidebar) | [parser/types.ts:1400](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1400) |
