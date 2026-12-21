# FactorSampleExpression

Defined in: [parser/types.ts:2439](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2439)

Randomly selects `numSamples` conditions from its factors for each participant (`"action": "sample"`). If there is more than one factor, their conditions are concatenated first, as with `concat`. See [FactorAction](../type-aliases/FactorAction.md) for the other actions, and the [factors guide](https://revisit.dev/docs/designing-studies/sequences/factors/#action-sample) for more context.

`samplingStrategy` sets whether a condition can be selected more than once:

- `withoutReplacement`: each condition is selected at most once.
- `withReplacement`: a condition can be selected more than once.

For example, this selects three of the six incongruent Stroop pairs (see [FactorRemoveExpression](FactorRemoveExpression.md)) for each participant:

```json
"sampledIncongruent": {
  "action": "sample",
  "factors": ["incongruentPairs"],
  "numSamples": 3,
  "samplingStrategy": "withoutReplacement"
}
```

One participant might get:

```json
[
  { "word": "RED", "inkColor": "BLUE" },
  { "word": "RED", "inkColor": "GREEN" },
  { "word": "BLUE", "inkColor": "RED" }
]
```

The sampler runs once for each participant. Thus, within one participant's sequence, every use of the same named factor (here `sampledIncongruent`) gets the same selection. To show the selection in random order, set `"order": "random"` on the [FactorBlock](FactorBlock.md).

The selection is made from the conditions eligible for the participant's between-subjects assignment. A block that narrows those conditions differently, for example through an `as` alias named after a between-subjects factor or through components that belong to one group, draws its own selection.

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="action"></a> `action` | `"sample"` | - | [parser/types.ts:2440](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2440) |
| <a id="factors"></a> `factors` | [`FactorOption`](../type-aliases/FactorOption.md)[] | The factors to sample from: names of factors or inline actions. | [parser/types.ts:2442](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2442) |
| <a id="numsamples"></a> `numSamples` | `number` | Number of conditions randomly selected for each participant. **As Type** integer **Minimum** 1 | [parser/types.ts:2450](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2450) |
| <a id="samplingstrategy"></a> `samplingStrategy` | `"withoutReplacement"` \| `"withReplacement"` | Whether selected conditions may repeat. | [parser/types.ts:2444](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2444) |
