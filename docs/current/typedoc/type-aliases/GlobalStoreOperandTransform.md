# GlobalStoreOperandTransform

> **GlobalStoreOperandTransform** = \{ `operation`: `"add"` \| `"subtract"` \| `"multiply"` \| `"divide"` \| `"subtractFrom"` \| `"divideInto"`; `value`: `number`; \} \| \{ `operation`: `"not"`; \}

Defined in: [parser/types.ts:26](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L26)

Transform the operand before applying the action; reverse operations use value op operand.
