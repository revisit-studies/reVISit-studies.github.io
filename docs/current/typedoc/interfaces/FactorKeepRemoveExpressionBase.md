# FactorKeepRemoveExpressionBase

Defined in: [parser/types.ts:2494](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2494)

The fields shared by [FactorKeepExpression](FactorKeepExpression.md) and [FactorRemoveExpression](FactorRemoveExpression.md). Give exactly one of `condition` or `items`.

## Extended by

- [`FactorKeepExpression`](FactorKeepExpression.md)
- [`FactorRemoveExpression`](FactorRemoveExpression.md)

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="condition"></a> `condition?` | [`FactorObject`](../type-aliases/FactorObject.md) | Parameter values to match. A condition matches if it has every listed parameter with the same value; parameters that are not listed can have any value. | [parser/types.ts:2498](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2498) |
| <a id="factor"></a> `factor` | [`FactorOption`](../type-aliases/FactorOption.md) | The factor to filter: the name of a factor or an inline action. | [parser/types.ts:2496](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2496) |
| <a id="items"></a> `items?` | [`FactorOption`](../type-aliases/FactorOption.md) \| [`FactorObject`](../type-aliases/FactorObject.md)[] | Complete conditions to match, as a list or as another factor whose conditions are used. A condition matches only if all of its parameters equal one of the items. An item that uses the parameter names from before an `as` rename is matched against the condition's original values instead. | [parser/types.ts:2500](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2500) |
