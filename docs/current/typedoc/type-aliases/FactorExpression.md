# FactorExpression

> **FactorExpression** = [`FactorCombinationExpression`](../interfaces/FactorCombinationExpression.md) \| [`FactorConcatExpression`](../interfaces/FactorConcatExpression.md) \| [`FactorKeepExpression`](../interfaces/FactorKeepExpression.md) \| [`FactorRemoveExpression`](../interfaces/FactorRemoveExpression.md) \| [`FactorSampleExpression`](../interfaces/FactorSampleExpression.md) \| [`FactorRepeatExpression`](../interfaces/FactorRepeatExpression.md)

Defined in: [parser/types.ts:2657](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2657)

A factor created by an action on other factors. The `action` field chooses the operation; see [FactorAction](FactorAction.md) for the list of actions, and the factors guide on [nesting](https://revisit.dev/docs/designing-studies/sequences/factors/#nesting) and [binding factors to components](https://revisit.dev/docs/designing-studies/sequences/factors/#binding-factors-to-components).

The factors given to an action can be names of other factors or inline actions, so actions can be nested. For example, this Stroop test shows every congruent pair and three sampled incongruent pairs, and shows each of them twice:

```json
"factors": {
  "color": ["RED", "GREEN", "BLUE"],
  "congruentPairs": {
    "action": "zip",
    "factors": ["color", "color"],
    "as": ["word", "inkColor"]
  },
  "incongruentPairs": {
    "action": "remove",
    "factor": {
      "action": "cross",
      "factors": ["color", "color"],
      "as": ["word", "inkColor"]
    },
    "items": "congruentPairs"
  },
  "stroopTrials": {
    "action": "repeat",
    "numRepeats": 2,
    "factors": [{
      "action": "concat",
      "factors": [
        "congruentPairs",
        {
          "action": "sample",
          "factors": ["incongruentPairs"],
          "numSamples": 3,
          "samplingStrategy": "withoutReplacement"
        }
      ]
    }]
  }
},
"sequence": {
  "order": "fixed",
  "components": [
    {
      "type": "factor",
      "id": "stroop",
      "factor": "stroopTrials",
      "components": "stroopTrial",
      "order": "random"
    }
  ]
}
```

Each participant sees 12 trials in random order: the 3 congruent pairs and the same 3 sampled incongruent pairs, twice each. The `stroopTrial` component reads each trial's values as `{{word}}` and `{{inkColor}}`.
