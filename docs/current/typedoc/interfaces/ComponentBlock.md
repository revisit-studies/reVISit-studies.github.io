# ComponentBlock

Defined in: [parser/types.ts:2186](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2186)

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="components"></a> `components` | (`string` \| `ComponentBlock` \| [`DynamicBlock`](DynamicBlock.md) \| [`FactorBlock`](FactorBlock.md))[] | The components that are included in the order. | [parser/types.ts:2192](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2192) |
| <a id="conditional"></a> `conditional?` | `boolean` | The conditional property shows the block only when the URL condition matches its `id`. | [parser/types.ts:2200](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2200) |
| <a id="id"></a> `id?` | `string` | The id of the block. This is used to identify the block in the SkipConditions and is only required if you want to refer to the whole block in the condition.to property. | [parser/types.ts:2188](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2188) |
| <a id="interruptions"></a> `interruptions?` | [`InterruptionBlock`](../type-aliases/InterruptionBlock.md)[] | The interruptions property specifies an array of interruptions. These can be used for breaks or attention checks. | [parser/types.ts:2196](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2196) |
| <a id="numsamples"></a> `numSamples?` | `number` | The number of samples to use for the random assignments. This means you can randomize across 3 components while only showing a participant 2 at a time. | [parser/types.ts:2194](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2194) |
| <a id="order"></a> `order` | [`ComponentOrder`](../type-aliases/ComponentOrder.md) | The type of order. This can be random (pure random), latinSquare (random with some guarantees), or fixed. | [parser/types.ts:2190](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2190) |
| <a id="skip"></a> `skip?` | [`SkipConditions`](../type-aliases/SkipConditions.md) | The skip conditions for the block. | [parser/types.ts:2198](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2198) |
