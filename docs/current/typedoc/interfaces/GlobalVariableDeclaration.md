# GlobalVariableDeclaration

Defined in: [parser/types.ts:14](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L14)

## Extends

- `Pick`\<[`ShortTextResponse`](ShortTextResponse.md), `"minCharLength"` \| `"maxCharLength"` \| `"minWordLength"` \| `"maxWordLength"` \| `"textValidation"` \| `"builtInValidation"`\>

## Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="builtinvalidation"></a> `builtInValidation?` | [`BuiltInValidationType`](../type-aliases/BuiltInValidationType.md) | Applies one predefined format from BuiltInValidationType to the response value. | [`ShortTextResponse`](ShortTextResponse.md).[`builtInValidation`](ShortTextResponse.md#builtinvalidation) | [parser/types.ts:740](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L740) |
| <a id="initialvalue"></a> `initialValue` | [`GlobalStoreValue`](../type-aliases/GlobalStoreValue.md) | - | - | [parser/types.ts:15](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L15) |
| <a id="max"></a> `max?` | `number` | Inclusive bound, valid only for a numeric initialValue. | - | [parser/types.ts:19](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L19) |
| <a id="maxcharlength"></a> `maxCharLength?` | `number` | The maximum number of characters accepted in the response. Must be greater than 0 when the response is required. | [`ShortTextResponse`](ShortTextResponse.md).[`maxCharLength`](ShortTextResponse.md#maxcharlength) | [parser/types.ts:732](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L732) |
| <a id="maxwordlength"></a> `maxWordLength?` | `number` | The maximum number of whitespace-separated words accepted in the response. Must be greater than 0 when the response is required. | [`ShortTextResponse`](ShortTextResponse.md).[`maxWordLength`](ShortTextResponse.md#maxwordlength) | [parser/types.ts:736](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L736) |
| <a id="min"></a> `min?` | `number` | Inclusive bound, valid only for a numeric initialValue. | - | [parser/types.ts:17](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L17) |
| <a id="mincharlength"></a> `minCharLength?` | `number` | The minimum number of characters accepted in the response. | [`ShortTextResponse`](ShortTextResponse.md).[`minCharLength`](ShortTextResponse.md#mincharlength) | [parser/types.ts:730](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L730) |
| <a id="minwordlength"></a> `minWordLength?` | `number` | The minimum number of whitespace-separated words accepted in the response. | [`ShortTextResponse`](ShortTextResponse.md).[`minWordLength`](ShortTextResponse.md#minwordlength) | [parser/types.ts:734](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L734) |
| <a id="strictmax"></a> `strictMax?` | `number` | - | - | [parser/types.ts:21](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L21) |
| <a id="strictmin"></a> `strictMin?` | `number` | - | - | [parser/types.ts:20](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L20) |
| <a id="textvalidation"></a> `textValidation?` | [`TextValidationRule`](TextValidationRule.md)[] | Validation rules applied to the response value in array order. | [`ShortTextResponse`](ShortTextResponse.md).[`textValidation`](ShortTextResponse.md#textvalidation) | [parser/types.ts:738](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L738) |
