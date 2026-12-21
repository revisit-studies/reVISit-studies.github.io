# FactorCombinationExpression

Defined in: [parser/types.ts:2360](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2360)

Combines one or more factors with `"action": "cross"` or `"action": "zip"`. See [FactorAction](../type-aliases/FactorAction.md) for the other actions, and the factors guide on [cross](https://revisit.dev/docs/designing-studies/sequences/factors/#action-cross), [zip](https://revisit.dev/docs/designing-studies/sequences/factors/#action-zip), and [naming output parameters](https://revisit.dev/docs/designing-studies/sequences/factors/#naming-output-parameters).

## Cross

`cross` creates the [Cartesian product](https://en.wikipedia.org/wiki/Cartesian_product) of its factors: one condition for every combination of their levels. For example, with `"color": ["RED", "GREEN", "BLUE"]` and `"congruence": ["neutral", "incongruent"]`:

```json
"stroopConditions": {
  "action": "cross",
  "factors": ["color", "congruence"]
}
```

results in 3 × 2 = 6 conditions:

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

## Zip

`zip` pairs the levels of its factors by position. For example, a zip over `"f1": ["x", "y", "z"]` and `"f2": ["1", "2", "3"]`:

```json
"paired": {
  "action": "zip",
  "factors": ["f1", "f2"]
}
```

results in three conditions:

```json
[
  { "f1": "x", "f2": "1" },
  { "f1": "y", "f2": "2" },
  { "f1": "z", "f2": "3" }
]
```

If the factors have different lengths, ReVISit stops after the shortest one and shows a parser warning.

## Naming Output Parameters

The optional `as` array renames the output parameters, with one name per input factor. Each input that `as` renames must give a single parameter. When you combine a factor with itself, `as` gives the parameters readable names. Without it, they are numbered, so crossing `color` with itself gives conditions such as `{ "color_0": "RED", "color_1": "GREEN" }`. With `as`:

```json
"allPairs": {
  "action": "cross",
  "factors": ["color", "color"],
  "as": ["word", "inkColor"]
}
```

results in 3 × 3 = 9 conditions, from `{ "word": "RED", "inkColor": "RED" }` to `{ "word": "BLUE", "inkColor": "BLUE" }`. A `zip` of `color` with itself gives the congruent Stroop pairs, where the word and ink color always match:

```json
"congruentPairs": {
  "action": "zip",
  "factors": ["color", "color"],
  "as": ["word", "inkColor"]
}
```

```json
[
  { "word": "RED", "inkColor": "RED" },
  { "word": "GREEN", "inkColor": "GREEN" },
  { "word": "BLUE", "inkColor": "BLUE" }
]
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="action"></a> `action` | `"cross"` \| `"zip"` | `cross` for every combination of levels, or `zip` to pair levels by position. | [parser/types.ts:2362](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2362) |
| <a id="as"></a> `as?` | `string`[] | Optional output parameter names, one for each input factor. | [parser/types.ts:2366](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2366) |
| <a id="factors"></a> `factors` | [`FactorOption`](../type-aliases/FactorOption.md)[] | The factors to combine: names of factors or inline actions. | [parser/types.ts:2364](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L2364) |
