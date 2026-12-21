# OrderedFactorValues

Defined in: [parser/types.ts:2222](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2222)

A reusable list of factor values with participant-level ordering and optional sampling.
The selected order is shared by every reference to the named factor in one sequence.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="numsamples"></a> `numSamples?` | `number` | Number of values selected for each participant, taken from the start of the ordered list. Without a `random` or `latinSquare` order, every participant gets the first `numSamples` values. | [parser/types.ts:2227](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2227) |
| <a id="order"></a> `order?` | [`ComponentOrder`](../type-aliases/ComponentOrder.md) | How the values are ordered for each participant: `fixed` (the default), `random`, or `latinSquare`. | [parser/types.ts:2225](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2225) |
| <a id="values"></a> `values` | [`FactorValue`](../type-aliases/FactorValue.md)[] | - | [parser/types.ts:2223](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2223) |
