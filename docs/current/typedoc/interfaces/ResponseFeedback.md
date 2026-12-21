# ResponseFeedback

Defined in: [parser/types.ts:1316](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1316)

Custom training messages. Arrays select a message for each answer-checking attempt (first entry for attempt 1), repeating the last entry for later attempts. Tokens: \{attemptsUsed\} and \{attemptsLeft\}.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="correcttext"></a> `correctText?` | `string` \| `string`[] | Message when this response is correct. | [parser/types.ts:1318](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1318) |
| <a id="exhaustedtext"></a> `exhaustedText?` | `string` \| `string`[] | Message when this response is incorrect and all attempts have been used. | [parser/types.ts:1324](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1324) |
| <a id="hints"></a> `hints?` | `string`[] | Progressive hints shown alongside incorrect feedback while attempts remain. One per trial-wide answer-checking attempt, repeating the final hint for later attempts. | [parser/types.ts:1326](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1326) |
| <a id="incorrecttext"></a> `incorrectText?` | `string` \| `string`[] | Message when this response is incorrect. Also used after the final attempt when exhaustedText is absent. | [parser/types.ts:1320](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1320) |
| <a id="incorrecttextbyvalue"></a> `incorrectTextByValue?` | `Record`\<`string`, `string`\> | Incorrect-feedback message selected by the submitted option value. Falls back to incorrectText when no value matches. | [parser/types.ts:1322](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L1322) |
