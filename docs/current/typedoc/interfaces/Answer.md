# Answer

Defined in: [parser/types.ts:1357](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1357)

The Answer interface is used to define the properties of an answer. Answers are used to define the correct answer for a task. These are generally used in training tasks or if skip logic is required based on the answer.

The answer field is used to define the correct answer to the question. The acceptableLow and acceptableHigh fields define an inclusive numeric range (also used for skip logic and analysis). Values in the range are correct, as is the answer itself. With a numeric answer, an in-range value that differs from it still scores as correct and allows progression, but numerical and slider responses without a custom scorer show "Almost Correct" feedback that reveals the answer. For example, if the answer is 5, acceptableLow is 4 and acceptableHigh is 6, then 4.5 is almost correct.

Here's an example of how to use the Answer interface to define the correct answer to a question:

```json
{
  "type": "markdown",
  "path": "<study-name>/assets/question.md",
  "response": [
    {
      "id": "response1",
      "prompt": "What is 2 + 2?",
      "location": "belowStimulus",
      "type": "numerical"
    }
  ],
  "correctAnswer": [{
      "id": "response1",
      "answer": 4
    }]
  }
```

In this example, the correct answer to the question "What is 2 + 2?" is 4. If the participant answers 4, they will be considered correct. If they answer anything other than 4, they will be considered incorrect.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="acceptableanswers"></a> `acceptableAnswers?` | `any`[] | Accepted complete answers, usable on their own or in addition to answer. Each entry is a complete value, such as a checkbox selection array or a ranking value-to-position object. | [parser/types.ts:1371](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1371) |
| <a id="acceptablehigh"></a> `acceptableHigh?` | `number` | Inclusive upper bound of the numeric range. Values in the range are correct, or almost correct when they differ from a numeric answer. | [parser/types.ts:1366](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1366) |
| <a id="acceptablelow"></a> `acceptableLow?` | `number` | Inclusive lower bound of the numeric range. Values in the range are correct, or almost correct when they differ from a numeric answer. | [parser/types.ts:1364](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1364) |
| <a id="answer"></a> `answer?` | `any` | The exact or preferred answer. Optional when acceptableAnswers or a numeric bound defines accepted answers. | [parser/types.ts:1362](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1362) |
| <a id="casesensitive"></a> `caseSensitive?` | `boolean` | Whether textual answers must match letter case. Defaults to true. | [parser/types.ts:1373](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1373) |
| <a id="correctnessthreshold"></a> `correctnessThreshold?` | `number` | Minimum score from 0 to 1 required for this answer to be considered correct. Defaults to 1. **Minimum** 0 **Maximum** 1 | [parser/types.ts:1368](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1368) |
| <a id="feedback"></a> `feedback?` | [`ResponseFeedback`](ResponseFeedback.md) | Customize correct and incorrect feedback and hints for this response. | [parser/types.ts:1375](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1375) |
| <a id="id"></a> `id` | `string` | The id of the answer. This is used to identify the answer in the data file. | [parser/types.ts:1359](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1359) |
