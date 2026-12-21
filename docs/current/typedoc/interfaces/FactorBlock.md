# FactorBlock

Defined in: [parser/types.ts:2668](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2668)

Materialize components for each condition selected from a factor. See [Binding Factors to Components](https://revisit.dev/docs/designing-studies/sequences/factors/#binding-factors-to-components) in the factors guide.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="components"></a> `components` | `string` \| `string`[] | One or more base components materialized for every factor condition. Names may include factor parameter templates. | [parser/types.ts:2674](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2674) |
| <a id="conditional"></a> `conditional?` | `boolean` | - | [parser/types.ts:2679](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2679) |
| <a id="factor"></a> `factor` | [`FactorOption`](../type-aliases/FactorOption.md) | Named factor or inline factor expression to materialize at this sequence location. | [parser/types.ts:2672](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2672) |
| <a id="id"></a> `id` | `string` | - | [parser/types.ts:2670](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2670) |
| <a id="interruptions"></a> `interruptions?` | [`InterruptionBlock`](../type-aliases/InterruptionBlock.md)[] | - | [parser/types.ts:2677](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2677) |
| <a id="order"></a> `order?` | [`ComponentOrder`](../type-aliases/ComponentOrder.md) | How the generated trials are ordered: `fixed` (the default), `random`, or `latinSquare`. `latinSquare` is not available when the factor is sampled or ordered for each participant, such as a `sample`, or a `values` list with a `random` or `latinSquare` order or with `numSamples`. Use `random` instead, or counterbalance in the factor itself with `{ "values": [...], "order": "latinSquare", "numSamples": n }`. | [parser/types.ts:2676](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2676) |
| <a id="skip"></a> `skip?` | [`SkipConditions`](../type-aliases/SkipConditions.md) | - | [parser/types.ts:2678](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2678) |
| <a id="type"></a> `type` | `"factor"` | - | [parser/types.ts:2669](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2669) |
