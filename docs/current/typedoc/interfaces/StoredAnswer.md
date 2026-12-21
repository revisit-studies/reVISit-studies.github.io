# StoredAnswer

Defined in: [store/types.ts:144](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L144)

The StoredAnswer object is a data structure describing the participant's interaction with an individual component. It is the data structure used as values of the `answers` object of [ParticipantData](ParticipantData.md). The general structure for this is below:

```json
{
  "answer": {
    "barChart": [
      1.3
    ]
  },
  "startTime": 1711641174858,
  "endTime": 1711641178836,
  "windowEvents": [
    ...
  ]
}
```
The `answer` object here uses the "id" in the [BaseResponse](BaseResponse.md) list of the component in your [StudyConfig](StudyConfig.md) as its keys. It then contains a list of the answers given. You are also given a start and end time for the participant's interaction with the component. Lastly, a set of windowEvents is given. Below is an example of the windowEvents list.

Each item in the window event is given a time, a position an event name, and some extra information for the event (for mouse events, this is the location).

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="answer"></a> `answer` | `Record`\<`string`, [`JsonValue`](../type-aliases/JsonValue.md)\> | Object whose keys are the "id"s in the Response list of the component in the StudyConfig and whose value is the inputted value from the participant. | [store/types.ts:152](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L152) |
| <a id="assetidentifier"></a> `assetIdentifier?` | `string` | Recording/transcription key for this accepted entry. Legacy records use identifier. | [store/types.ts:148](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L148) |
| <a id="checkanswer"></a> `checkAnswer?` | `CheckAnswerState` | Per-response grading state and Check Answer attempts for this trial. | [store/types.ts:212](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L212) |
| <a id="componentname"></a> `componentName` | `string` | - | [store/types.ts:154](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L154) |
| <a id="correctanswer"></a> `correctAnswer` | [`Answer`](Answer.md)[] | The correct answer for the component. | [store/types.ts:202](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L202) |
| <a id="endtime"></a> `endTime` | `number` | Time that the user ended interaction with the component in epoch milliseconds. | [store/types.ts:162](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L162) |
| <a id="entirescreenverification"></a> `entireScreenVerification?` | `EntireScreenVerification` | How the entire-monitor share for this trial's recording was verified. | [store/types.ts:150](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L150) |
| <a id="formorder"></a> `formOrder?` | `Record`\<`string`, `string`[]\> | The order of the form elements in a base response. | [store/types.ts:208](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L208) |
| <a id="globalstoreentry"></a> `globalStoreEntry?` | [`GlobalStoreValues`](../type-aliases/GlobalStoreValues.md) | Active projection of the entry state for validation/analysis. Provenance remains canonical. | [store/types.ts:146](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L146) |
| <a id="helpbuttonclickedcount"></a> `helpButtonClickedCount` | `number` | A counter indicating how many times participants opened the help tab during a task. Clicking help, or accessing the tab via answer feedback on an incorrect answer both are included in the counter. | [store/types.ts:198](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L198) |
| <a id="identifier"></a> `identifier` | `string` | - | [store/types.ts:153](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L153) |
| <a id="incorrectanswers"></a> `incorrectAnswers` | `Record`\<`string`, \{ `id`: `string`; `value`: `unknown`[]; \}\> | Object whose keys are the "id"s in the Response list of the component in the StudyConfig and whose value is a list of incorrect inputted values from the participant. Only relevant for trials with `provideFeedback` enabled or custom answer-level feedback. | [store/types.ts:158](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L158) |
| <a id="optionorders"></a> `optionOrders` | `Record`\<`string`, [`ParsedStringOption`](ParsedStringOption.md)[]\> | The order of question options in the component. | [store/types.ts:204](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L204) |
| <a id="parameters"></a> `parameters` | `Record`\<`string`, `any`\> | The parameters that were passed to the component. | [store/types.ts:200](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L200) |
| <a id="questionorders"></a> `questionOrders` | `Record`\<`string`, `string`[]\> | The order of the questions in a matrix component. | [store/types.ts:206](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L206) |
| <a id="responsesubmitattempted"></a> `responseSubmitAttempted?` | `boolean` | Whether required-response errors were revealed for this trial after a Next attempt. | [store/types.ts:210](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L210) |
| <a id="starttime"></a> `startTime` | `number` | Time that the user began interacting with the component in epoch milliseconds. | [store/types.ts:160](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L160) |
| <a id="timedout"></a> `timedOut` | `boolean` | A boolean value that indicates whether the participant timed out on this question. | [store/types.ts:196](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L196) |
| <a id="trialorder"></a> `trialOrder` | `string` | The order of the trial in the sequence. | [store/types.ts:156](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L156) |
| <a id="windowevents"></a> `windowEvents` | `EventType`[] | A list containing the time (in epoch milliseconds), the event type, and its data. The `windowfocus` events describe document focus during tab capture, with a `visit-end` marker closing each tracked visit. A `sampling` marker and optional `estimated` value identify focus measurements taken by polling. A `tabcapture` event marks potential gaps in visibility tracking. `"windowEvents": [ [ 1711641174878, "mousedown", [ 1843, 286 ] ], [ 1711641174878, "focus", "BUTTON" ], [ 1711641174935, "mouseup", [ 1843, 286 ] ], . . . [ 1711641178706, "mousemove", [ 1868, 728 ] ] ]` | [store/types.ts:194](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/store/types.ts#L194) |
