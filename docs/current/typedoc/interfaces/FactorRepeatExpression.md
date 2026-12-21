# FactorRepeatExpression

Defined in: [parser/types.ts:2481](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2481)

Repeats the conditions of its factors `numRepeats` times (`"action": "repeat"`). If there is more than one factor, their conditions are concatenated first, as with `concat`, and then the whole list is repeated. See [FactorAction](../type-aliases/FactorAction.md) for the other actions, and the [factors guide](https://revisit.dev/docs/designing-studies/sequences/factors/#action-repeat) for more context.

For example, with `"color": ["RED", "GREEN", "BLUE"]`:

```json
"colorTwice": {
  "action": "repeat",
  "factors": ["color"],
  "numRepeats": 2
}
```

results in 3 × 2 = 6 conditions:

```json
[
  { "color": "RED" },
  { "color": "GREEN" },
  { "color": "BLUE" },
  { "color": "RED" },
  { "color": "GREEN" },
  { "color": "BLUE" }
]
```

The repeats stay in this order. To shuffle the trials, set `order` on the [FactorBlock](FactorBlock.md).

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="action"></a> `action` | `"repeat"` | - | [parser/types.ts:2482](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2482) |
| <a id="factors"></a> `factors` | [`FactorOption`](../type-aliases/FactorOption.md)[] | The factors to repeat: names of factors or inline actions. | [parser/types.ts:2484](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2484) |
| <a id="numrepeats"></a> `numRepeats` | `number` | Number of times the concatenated condition sequence is repeated. **As Type** integer **Minimum** 1 | [parser/types.ts:2490](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2490) |
