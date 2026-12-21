# FactorConcatExpression

Defined in: [parser/types.ts:2400](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2400)

Concatenates the conditions of one or more factors in order (`"action": "concat"`). See [FactorAction](../type-aliases/FactorAction.md) for the other actions, and the [factors guide](https://revisit.dev/docs/designing-studies/sequences/factors/#action-concat) for more context.

For example, given these factors:

```json
"factors": {
  "f1": ["x", "y", "z"],
  "f2": ["a", "b", "c"],
  "joined": {
    "action": "concat",
    "factors": ["f1", "f2"]
  }
}
```

`joined` results in these conditions:

```json
[
  { "f1": "x" },
  { "f1": "y" },
  { "f1": "z" },
  { "f2": "a" },
  { "f2": "b" },
  { "f2": "c" }
]
```

Each condition keeps its original parameter names; `concat` does not rename them to the new factor's name. To join trials that were built separately, such as congruent and incongruent Stroop trials, see the example in [FactorExpression](../type-aliases/FactorExpression.md).

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="action"></a> `action` | `"concat"` | - | [parser/types.ts:2401](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2401) |
| <a id="factors"></a> `factors` | [`FactorOption`](../type-aliases/FactorOption.md)[] | The factors to concatenate, in order: names of factors or inline actions. | [parser/types.ts:2403](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2403) |
