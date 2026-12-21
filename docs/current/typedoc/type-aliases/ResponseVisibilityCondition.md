# ResponseVisibilityCondition

> **ResponseVisibilityCondition** = `object` & [`ValueCondition`](ValueCondition.md) \| `object` & [`ValueCondition`](ValueCondition.md) \| \{ `comparison`: `"isCorrect"`; `value`: `boolean`; \}

Defined in: [parser/types.ts:483](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L483)

Controls visibility based on another response's answer in the same component.
List equality comparisons ignore selection order.
Unanswered or conditionally hidden controlling responses never satisfy a condition.
