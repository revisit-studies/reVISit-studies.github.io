# Dynamic Blocks

Some studies require knowledge of the participant's responses to previous questions to determine the next component that is shown. For example, if a participant answers a question incorrectly, they may be shown a simpler task next. Alternatively, if a participant answers a question correctly, they may be shown a more difficult task next. This is a common feature in adaptive testing, where the difficulty of the questions adapts to the participant's performance.

## Overview

In reVISit, this can be achieved using dynamic blocks. Dynamic blocks are blocks that use a function to calculate what the next component will be. See the [DynamicBlock](../../../typedoc/interfaces/DynamicBlock/) for the complete interface definition.

The dynamic block function is a TypeScript/JavaScript function that is defined in the `src/public/study-name/` folder and is referenced in the study configuration file like so:

```json title="public/study-name/config.json"
"sequence": {
  "order": "fixed",
  "components": [
    "introduction",
    {
      "id": "dynamicBlock",
      "order": "dynamic",
      "functionPath": "study-name/dynamic.ts",
      "parameters": {
        "param1": "value1",
        "param2": "value2"
      }
    },
    "post-study-survey"
  ]
}
```

In this example, the `dynamicBlock` component is a dynamic block that uses the function defined in `src/public/study-name/dynamic.ts` to determine the next component. The `parameters` field is used to pass any parameters to the function.

The `functionPath` is relative to `src/public/`, and the function file must be present in the deployed study at that exact path. ReVISit loads dynamic function modules before the study starts. If a file is missing or cannot be loaded, the study will not start. This runtime module loading check is separate from parser validation of statically declared React component paths; see [Parser Errors](../testing/parser-errors.md) for static configuration errors. A missing or unloadable dynamic function module may only become apparent when the study starts.

The function in `src/public/study-name/dynamic.ts` uses the following types provided by reVISit:

```ts title="src/public/study-name/dynamic.ts"
export default function dynamicFunction({ answers, customParameters, currentStep, currentBlock } : JumpFunctionParameters<T>): JumpFunctionReturnVal
```

Where `JumpFunctionParameters` is defined as:

```ts title="src/store/types.ts"
export interface JumpFunctionParameters<T> {
  store: Readonly<Record<string, string | number | boolean>>,
  answers: ParticipantData['answers'],
  customParameters: T,
  currentStep: number,
  currentBlock: string,
}
```

And `JumpFunctionReturnVal` is defined as:

```ts title="src/store/types.ts"
export interface JumpFunctionReturnVal {
  component: string | null,
  parameters?: Record<string, any>,
  correctAnswer?: Answer[],
}
```

The `answers` field is an object that contains the participant's answers to all the questions so far. The `customParameters` field is an object that contains any parameters passed to the function from the study configuration file. The `currentStep` field is the current step index in the flattened sequence, and `currentBlock` is the id/path prefix for the active dynamic block.

For studies with [Global Variables](./global-variables.md), `store` contains the global values corresponding to the accepted prefix before the current dynamic trial. Use it to choose a component or calculate its parameters; it is a read-only snapshot, so return updates through trial submission rather than changing it inside the dynamic function.

The function should return an object with the following fields:

- `component`: The id of the next component to show. If this is `null`, the study will exit the dynamic block and continue with the next component in the sequence.
- `parameters` (optional): Any parameters to pass to the next component. This is useful for passing information from the dynamic block to the next component to control how the next component renders.
- `correctAnswer` (optional): An array of correct answers to the questions that have been asked so far. This is used to calculate the participant's score at the end of the study.

It is required that the function you provide is deterministic, and has no randomness. This is because the function will be run multiple times during the study, and the same inputs should always produce the same outputs.

Here is an example of a dynamic function that shows a component five times, and passes the number of answers given so far as a parameter:

```ts title="src/public/test-step-logic/func.ts"
import { JumpFunctionParameters, JumpFunctionReturnVal } from '../../store/types';

export default function func({ answers, customParameters }: JumpFunctionParameters<{name: string}>): JumpFunctionReturnVal {
  const topAnswerLength = Object.entries(answers)
    .filter(([key, _]) => key.startsWith(`${customParameters.name}`))
    .filter(([_, value]) => value.endTime > -1)
    .length;

  if (topAnswerLength === 5) {
    return { component: null };
  }

  return { component: 'reactComponent', parameters: { n: topAnswerLength || 0 } };
}
```

`answers` contains every answer of the participant, not only those from this block. Each key identifies one answer: components outside dynamic blocks use `componentName_step`, and each component shown by a dynamic block uses `blockId_step_componentName_iteration`. Here, `step` is the position of the dynamic block in the participant's sequence, starting at 0, and `iteration` counts the components the block has shown, starting at 0. To count only this block's answers, the function keeps the keys that start with the block's prefix, which the reVISit Spec passes in as a parameter:

```json title="public/test-step-logic/config.json"
{
  "id": "loopingBlock",
  "order": "dynamic",
  "functionPath": "test-step-logic/func.ts",
  "parameters": {
    "name": "loopingBlock_1_"
  }
}
```

Instead of writing the prefix in the reVISit Spec, you can also build it from the function's arguments as `` `${currentBlock}_${currentStep}_` ``, which keeps working if the block moves in the sequence.

The function then keeps only submitted answers (`endTime > -1`). After 5 answers, it returns `null`, which exits the dynamic block. Otherwise, it returns the id of the next component to show, `reactComponent`, and passes the number of answers so far as the parameter `n`.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "Dynamic Block Demo", url: "https://revisit.dev/study/demo-dynamic/"}
  ]}
  codeLinks={[
    {name: "Dynamic Block Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-dynamic"}
  ]}
  referenceLinks={[
    {name: "Dynamic Block", url:"../../../typedoc/interfaces/DynamicBlock"}
  ]}
/>
