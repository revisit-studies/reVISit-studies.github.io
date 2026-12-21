# FactorAction

> **FactorAction** = `"cross"` \| `"zip"` \| `"concat"` \| `"keep"` \| `"remove"` \| `"sample"` \| `"repeat"`

Defined in: [parser/types.ts:2275](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2275)

The `action` of a [FactorExpression](FactorExpression.md). An action creates a new factor from one or more existing factors, which can be names of other factors or inline actions. For a walkthrough of factors, including how to bind them to components and how to vary them between subjects, see [Declarative Study Design using Factors](https://revisit.dev/docs/designing-studies/sequences/factors/), and its [Actions](https://revisit.dev/docs/designing-studies/sequences/factors/#actions) section for an overview of each action.

Every factor resolves to a list of **conditions**. Each condition is a set of named parameters, such as `{ "color": "RED", "congruence": "neutral" }`. By default, each parameter is named after the factor it came from. A level that is an object adds each of its keys as a parameter instead. A [FactorBlock](../interfaces/FactorBlock.md) creates one copy of its components for each condition, and the components read the parameters as templates, such as `{{color}}`.

| Action | Fields | Result | Details and examples |
| --- | --- | --- | --- |
| `cross` | `factors`, optional `as` | Every combination of the levels (Cartesian product) | [FactorCombinationExpression](../interfaces/FactorCombinationExpression.md) |
| `zip` | `factors`, optional `as` | The levels paired by position | [FactorCombinationExpression](../interfaces/FactorCombinationExpression.md) |
| `concat` | `factors` | The conditions of each factor, in order | [FactorConcatExpression](../interfaces/FactorConcatExpression.md) |
| `repeat` | `factors`, `numRepeats` | The conditions repeated `numRepeats` times | [FactorRepeatExpression](../interfaces/FactorRepeatExpression.md) |
| `sample` | `factors`, `numSamples`, `samplingStrategy` | `numSamples` random conditions for each participant | [FactorSampleExpression](../interfaces/FactorSampleExpression.md) |
| `keep` | `factor`, `condition` or `items` | Only the matching conditions | [FactorKeepExpression](../interfaces/FactorKeepExpression.md) |
| `remove` | `factor`, `condition` or `items` | Every condition except the matching ones | [FactorRemoveExpression](../interfaces/FactorRemoveExpression.md) |

For an example that nests several actions, see [FactorExpression](FactorExpression.md).

## Example

The Stroop test crosses a color factor with a congruence factor:

```json
"factors": {
  "color": ["RED", "GREEN", "BLUE"],
  "congruence": ["neutral", "incongruent"],
  "stroopConditions": {
    "action": "cross",
    "factors": ["color", "congruence"]
  }
}
```

This results in 3 × 2 = 6 conditions, one for each combination of color and congruence:

```json
[
  { "color": "RED", "congruence": "neutral" },
  { "color": "RED", "congruence": "incongruent" },
  { "color": "GREEN", "congruence": "neutral" },
  { "color": "GREEN", "congruence": "incongruent" },
  { "color": "BLUE", "congruence": "neutral" },
  { "color": "BLUE", "congruence": "incongruent" }
]
```
