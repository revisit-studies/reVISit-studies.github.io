# MatrixQuestionOption

Defined in: [parser/types.ts:433](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L433)

The MatrixQuestionOption interface is used to define the question options for matrix responses.
The label is the fallback text displayed to participants, and the value is the key stored in the participant's data.
The optional left and right labels allow bipolar rows to label each side of the matrix without changing stored values.
When `leftLabel` is specified, it takes precedence over `label` for the left-side row text.

## Extends

- [`StringOption`](StringOption.md)

## Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="infotext"></a> `infoText?` | `string` | The description that is displayed when the participant hovers over the option. This does not accept markdown. | [`StringOption`](StringOption.md).[`infoText`](StringOption.md#infotext) | [parser/types.ts:419](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L419) |
| <a id="label"></a> `label` | `string` | The label displayed to participants. Markdown is supported. | [`StringOption`](StringOption.md).[`label`](StringOption.md#label) | [parser/types.ts:415](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L415) |
| <a id="leftlabel"></a> `leftLabel?` | `string` | The label displayed on the left side of the matrix row. Takes precedence over label when specified. Defaults to label. | - | [parser/types.ts:435](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L435) |
| <a id="rightlabel"></a> `rightLabel?` | `string` | The label displayed on the right side of the matrix row. | - | [parser/types.ts:437](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L437) |
| <a id="value"></a> `value?` | `string` | The value stored in the participant's data. Defaults to label. | [`StringOption`](StringOption.md).[`value`](StringOption.md#value) | [parser/types.ts:417](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L417) |
