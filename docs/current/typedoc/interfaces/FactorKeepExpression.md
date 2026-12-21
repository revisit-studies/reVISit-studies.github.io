# FactorKeepExpression

Defined in: [parser/types.ts:2559](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2559)

Retains only the matching conditions of an existing factor (`"action": "keep"`). [FactorRemoveExpression](FactorRemoveExpression.md) does the opposite. See [FactorAction](../type-aliases/FactorAction.md) for the other actions, and the [factors guide](https://revisit.dev/docs/designing-studies/sequences/factors/#actions-keep-and-remove) for more context.

The factor to filter is given in `factor`. Select the conditions to keep with exactly one of:

- `condition`: an object of parameter values. A condition matches if it has every listed parameter with the same value. Parameters that are not listed can have any value.
- `items`: a list of complete conditions, or another factor whose conditions are used. A condition matches only if all of its parameters equal one of the items. An item that uses the parameter names from before an `as` rename is matched against the condition's original values instead.

These examples filter the nine Stroop pairs from `allPairs` (see [FactorCombinationExpression](FactorCombinationExpression.md)):

```json
"allPairs": {
  "action": "cross",
  "factors": ["color", "color"],
  "as": ["word", "inkColor"]
}
```

Keep every pair where the word is RED:

```json
"redWord": {
  "action": "keep",
  "factor": "allPairs",
  "condition": { "word": "RED" }
}
```

```json
[
  { "word": "RED", "inkColor": "RED" },
  { "word": "RED", "inkColor": "GREEN" },
  { "word": "RED", "inkColor": "BLUE" }
]
```

Keep two specific pairs:

```json
"swappedPairs": {
  "action": "keep",
  "factor": "allPairs",
  "items": [
    { "word": "RED", "inkColor": "BLUE" },
    { "word": "BLUE", "inkColor": "RED" }
  ]
}
```

```json
[
  { "word": "RED", "inkColor": "BLUE" },
  { "word": "BLUE", "inkColor": "RED" }
]
```

## Extends

- [`FactorKeepRemoveExpressionBase`](FactorKeepRemoveExpressionBase.md)

## Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="action"></a> `action` | `"keep"` | - | - | [parser/types.ts:2560](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2560) |
| <a id="condition"></a> `condition?` | [`FactorObject`](../type-aliases/FactorObject.md) | Parameter values to match. A condition matches if it has every listed parameter with the same value; parameters that are not listed can have any value. | [`FactorKeepRemoveExpressionBase`](FactorKeepRemoveExpressionBase.md).[`condition`](FactorKeepRemoveExpressionBase.md#condition) | [parser/types.ts:2498](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2498) |
| <a id="factor"></a> `factor` | [`FactorOption`](../type-aliases/FactorOption.md) | The factor to filter: the name of a factor or an inline action. | [`FactorKeepRemoveExpressionBase`](FactorKeepRemoveExpressionBase.md).[`factor`](FactorKeepRemoveExpressionBase.md#factor) | [parser/types.ts:2496](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2496) |
| <a id="items"></a> `items?` | [`FactorOption`](../type-aliases/FactorOption.md) \| [`FactorObject`](../type-aliases/FactorObject.md)[] | Complete conditions to match, as a list or as another factor whose conditions are used. A condition matches only if all of its parameters equal one of the items. An item that uses the parameter names from before an `as` rename is matched against the condition's original values instead. | [`FactorKeepRemoveExpressionBase`](FactorKeepRemoveExpressionBase.md).[`items`](FactorKeepRemoveExpressionBase.md#items) | [parser/types.ts:2500](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2500) |
