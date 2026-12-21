# FactorRemoveExpression

Defined in: [parser/types.ts:2598](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2598)

Filters the matching conditions out of an existing factor (`"action": "remove"`). Conditions are selected the same way as for [FactorKeepExpression](FactorKeepExpression.md), with either `condition` or `items`. See [FactorAction](../type-aliases/FactorAction.md) for the other actions, and the [factors guide](https://revisit.dev/docs/designing-studies/sequences/factors/#actions-keep-and-remove) for more context.

For example, the incongruent Stroop pairs are every pair of colors except those where the word and ink color match. Take every pair with `cross`, then remove the matching pairs, which a `zip` builds:

```json
"allPairs": {
  "action": "cross",
  "factors": ["color", "color"],
  "as": ["word", "inkColor"]
},
"incongruentPairs": {
  "action": "remove",
  "factor": "allPairs",
  "items": {
    "action": "zip",
    "factors": ["color", "color"],
    "as": ["word", "inkColor"]
  }
}
```

With `"color": ["RED", "GREEN", "BLUE"]`, `incongruentPairs` results in 9 − 3 = 6 conditions:

```json
[
  { "word": "RED", "inkColor": "GREEN" },
  { "word": "RED", "inkColor": "BLUE" },
  { "word": "GREEN", "inkColor": "RED" },
  { "word": "GREEN", "inkColor": "BLUE" },
  { "word": "BLUE", "inkColor": "RED" },
  { "word": "BLUE", "inkColor": "GREEN" }
]
```

## Extends

- [`FactorKeepRemoveExpressionBase`](FactorKeepRemoveExpressionBase.md)

## Properties

| Property | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="action"></a> `action` | `"remove"` | - | - | [parser/types.ts:2599](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2599) |
| <a id="condition"></a> `condition?` | [`FactorObject`](../type-aliases/FactorObject.md) | Parameter values to match. A condition matches if it has every listed parameter with the same value; parameters that are not listed can have any value. | [`FactorKeepRemoveExpressionBase`](FactorKeepRemoveExpressionBase.md).[`condition`](FactorKeepRemoveExpressionBase.md#condition) | [parser/types.ts:2498](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2498) |
| <a id="factor"></a> `factor` | [`FactorOption`](../type-aliases/FactorOption.md) | The factor to filter: the name of a factor or an inline action. | [`FactorKeepRemoveExpressionBase`](FactorKeepRemoveExpressionBase.md).[`factor`](FactorKeepRemoveExpressionBase.md#factor) | [parser/types.ts:2496](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2496) |
| <a id="items"></a> `items?` | [`FactorOption`](../type-aliases/FactorOption.md) \| [`FactorObject`](../type-aliases/FactorObject.md)[] | Complete conditions to match, as a list or as another factor whose conditions are used. A condition matches only if all of its parameters equal one of the items. An item that uses the parameter names from before an `as` rename is matched against the condition's original values instead. | [`FactorKeepRemoveExpressionBase`](FactorKeepRemoveExpressionBase.md).[`items`](FactorKeepRemoveExpressionBase.md#items) | [parser/types.ts:2500](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2500) |
