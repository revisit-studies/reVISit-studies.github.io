# Custom Form Elements

Sometimes the [form elements](./forms.md) reVISit provides don't fit a task: you might want participants to sketch the trend they expect, sort cards into piles, place a point on a two-dimensional mood grid, mix a color, or [set the hands of a clock](https://revisit.dev/study/demo-custom-form-elements/reviewer-time-match). In that case, you can build your own form element in React and use it in your reVISit Spec like a built-in response. The [Custom Form Elements demo](https://revisit.dev/study/demo-custom-form-elements/) has five examples, which this page uses throughout. The image below shows the demo's color picker: participants match a target color with hue, saturation, and lightness sliders.

<img src={require('./img/custom-form-elements/hsl-color-picker.png').default} alt="An HSL color picker from the Custom Form Elements demo: a target color swatch above a custom form element with a preview swatch and hue, saturation, and lightness sliders whose tracks show the reachable colors." width="80%" />

## When to Use a Custom Form Element

For a UI element that collects an answer, a custom form element is usually a better choice than building the input into a [React stimulus](../components/react.md) or an [HTML stimulus](../components/html.md) and passing the answer back. In the reVISit Spec, a custom form element is a response in a component's `response` list, not a component of its own, so it can sit next to any stimulus and any built-in question. reVISit treats it like any built-in response:

- **Layout:** it sits with the other questions, wherever the reVISit Spec places it (above or below the stimulus, or in the sidebar), and can show the same prompt, required marker, and error message.
- **Checking:** `required` blocks an empty answer, and an exported `validate` function can add your own rules.
- **Grading:** the answer is compared with the correct answer in the reVISit Spec, or graded by an exported `score` function, so it works with correct-answer feedback and training.
- **Data:** the answer is saved and downloaded with the other answers, and every change is recorded, so replays show the element as the participant used it.
- **Reuse:** the element is independent of the stimulus, so the same element works across trials and studies, with settings passed in from the reVISit Spec as `parameters`.

Use a stimulus instead when the answer comes out of interacting with the stimulus itself, such as clicking a bar in a chart.

A custom form element can also bundle inputs that belong together into one answer, such as the number inputs of a points split, so one `validate` function can check them together. If you just need the same questions in many places, each with its own answer, a [base component](../../getting-started/how-does-it-work.md#base-components-and-inheritance) reuses them without code.

If you only want to change how a built-in response is validated or scored, you don't need a custom form element: give the response a `path` to a module that exports `validate` or `score`. See [Custom Validation](./validation-and-conditional-questions.md#custom-validation) and [Custom Scoring](./answers-trainings.md#custom-scoring).

## Creating a Custom Form Element

A custom form element is a React component, the default export of a `.tsx` file under `src/public/`. Its props are described by the [`CustomResponseParams`](https://github.com/revisit-studies/study/blob/main/src/store/types.ts) type:

- `response`: this response's entry from the reVISit Spec, including `prompt`, `secondaryText`, and `required`.
- `parameters`: the response's `parameters` from the reVISit Spec, for settings such as answer options.
- `value`: the current answer, or `null` before the participant answers.
- `error`: the validation message to show, if any.
- `disabled`: whether the answer can't be changed, for example in a replay.
- `isAnalysis`: whether the element is shown in a replay or analysis view rather than to a participant.
- `index` and `enumerateQuestions`: the question number and whether to show it.
- `field`: call `field.setValue(answer)` to store the answer and `field.onBlur()` when the participant finishes interacting. `field.getInputProps()` returns props for wiring up a native input.

Here are the shape buttons from the demo. Clicking a shape stores its name as the answer:

<img src={require('./img/custom-form-elements/shape-buttons.png').default} alt="Shape buttons from the Custom Form Elements demo: the prompt Click the matching shape above a red triangle, a blue circle, and an orange square." width="392" />

The code, shortened (see the [full code](https://github.com/revisit-studies/study/blob/main/src/public/demo-custom-form-elements/assets/ShapeButtons.tsx)):

```tsx title="src/public/demo-custom-form-elements/assets/ShapeButtons.tsx"
import { Group, Input, UnstyledButton } from '@mantine/core';
import { InputLabel } from '../../../components/response/InputLabel';
import { CustomResponseParams } from '../../../store/types';

const SHAPES = [
  { value: 'triangle', label: 'Triangle', shape: <polygon points="40,8 74,70 6,70" /> },
  { value: 'circle', label: 'Circle', shape: <circle cx="40" cy="40" r="32" /> },
  { value: 'square', label: 'Square', shape: <rect x="10" y="10" width="60" height="60" /> },
];

export default function ShapeButtons({
  response, value, error, disabled, isAnalysis, index, enumerateQuestions, field,
}: CustomResponseParams<Record<string, never>, string>) {
  return (
    <Input.Wrapper
      label={<InputLabel prompt={response.prompt} required={response.required !== false} index={index} enumerateQuestions={enumerateQuestions} />}
      description={response.secondaryText}
      error={error}
    >
      <Group>
        {SHAPES.map(({ value: shapeValue, label, shape }) => (
          <UnstyledButton
            key={shapeValue}
            aria-label={label}
            aria-pressed={value === shapeValue}
            // In replays, stay enabled so the recorded choice isn't greyed out, but ignore clicks.
            disabled={disabled && !isAnalysis}
            onClick={() => { if (!disabled) field.setValue(shapeValue); }}
            onBlur={() => field.onBlur()}
          >
            <svg width={80} height={80} viewBox="0 0 80 80" aria-hidden>{shape}</svg>
          </UnstyledButton>
        ))}
      </Group>
    </Input.Wrapper>
  );
}
```

The first type argument of `CustomResponseParams` is the type of `parameters`, and the second is the answer's type, here a string.

## Using a Custom Form Element in Your reVISit Spec

Add a response with `type` set to `custom` and a `path` to the component's file. Custom responses live in a component's `response` array, just like built-in responses:

```json title="public/demo-custom-form-elements/config.json"
"shape-pizza": {
  "type": "image",
  "path": "demo-custom-form-elements/assets/pizza.svg",
  "response": [
    {
      "id": "shape",
      "prompt": "Click the matching shape.",
      "location": "belowStimulus",
      "type": "custom",
      "path": "demo-custom-form-elements/assets/ShapeButtons.tsx"
    }
  ],
  "correctAnswer": [
    {
      "id": "shape",
      "answer": "triangle"
    }
  ]
}
```

Try the [shape trial](https://revisit.dev/study/demo-custom-form-elements/reviewer-shape-pizza) in the demo. The same trial also has a second custom response, a 5-point [rating slider](https://github.com/revisit-studies/study/blob/main/src/public/demo-custom-form-elements/assets/SmileySlider.tsx) whose thumb is a face; one component can hold several responses, custom or built-in.

:::note[Note]
The path here is relative to the `src/public` directory of the reVISit app, not the `public` directory used for most other study assets: the file `src/public/demo-custom-form-elements/assets/ShapeButtons.tsx` is `demo-custom-form-elements/assets/ShapeButtons.tsx` in the reVISit Spec. You can place your custom form element anywhere under `src/public`. We recommend the same folder structure that we suggest in the [React stimulus docs](../components/react.md).
:::

:::note[JSON-serializable values]
Custom response values must be JSON-serializable. This applies both to the values you store through `field.setValue(...)` and to any `default` value you define in the reVISit Spec. Strings, numbers, booleans, `null`, arrays, and plain objects are supported.
:::

## Matching the Built-in Look

reVISit renders a custom form element as it is: it doesn't add a prompt, required marker, or error message around it. To look like the built-in responses, wrap the element in Mantine's `Input.Wrapper` with reVISit's `InputLabel`, as the shape buttons above do. `InputLabel` shows the prompt, the required marker, and the question number if the study numbers its questions; `Input.Wrapper` shows the secondary text and the validation error.

## Custom Validation

To check an answer before the participant continues, export a function called `validate` from the same file as the component. It receives the current value, the answers to all responses in the component, and the response's config, so it can check against other answers or `response.parameters`. It returns an error message, or `null` if the answer is valid. The demo's points split checks several inputs together: the points must add up to the total set in `parameters`. Until they do, the running total shows how many points are assigned:

<img src={require('./img/custom-form-elements/points-split.png').default} alt="Points split from the Custom Form Elements demo: the question How much does each of these affect how much you trust a chart, with number inputs and bars for Data source, Design, Author, and Topic, and the running total 65 of 100 points assigned." width="530" />

Its `validate` function, simplified (see the [full code](https://github.com/revisit-studies/study/blob/main/src/public/demo-custom-form-elements/assets/PointsSplit.tsx)):

```tsx title="src/public/demo-custom-form-elements/assets/PointsSplit.tsx"
import { CustomResponseValidate } from '../../../store/types';

export const validate: CustomResponseValidate = (value, _values, response) => {
  const total = typeof response.parameters?.total === 'number' ? response.parameters.total : 100;
  const points = value && typeof value === 'object' && !Array.isArray(value) ? Object.values(value) : [];
  const assigned = points.reduce<number>((sum, p) => sum + (typeof p === 'number' ? p : 0), 0);

  if (assigned < total) return `Assign all ${total} points: ${total - assigned} left.`;
  if (assigned > total) return `Remove ${assigned - total} points: the total is ${assigned}.`;
  return null;
};
```

When a participant selects **Next**, validation runs for custom form elements as well as built-in responses. If `validate` returns an error, reVISit keeps the participant on the component and passes the message to the element as `error`. The error doesn't appear until the participant tries to continue.

Try the [points split trial](https://revisit.dev/study/demo-custom-form-elements/reviewer-points-split) in the demo: assign fewer than 100 points and select **Next**.

## Custom Scoring

Without a `score` function, reVISit grades a custom response by comparing its answer with the correct answer in the reVISit Spec, as with the shape buttons above. For answers that can be partly right, export a `score` function from the same file. It receives the answer and the correct answer and returns a score from `0` to `1`. The demo's HSL color picker stores a color such as `{ "h": 28, "s": 85, "l": 55 }` and scores it by how close it is to the target color. Its `score` function, simplified (see the [full code](https://github.com/revisit-studies/study/blob/main/src/public/demo-custom-form-elements/assets/HslColorPicker.tsx)):

```tsx title="src/public/demo-custom-form-elements/assets/HslColorPicker.tsx"
import { hsl } from 'd3';
import { CustomResponseScore } from '../../../store/types';

type HslValue = { h: number; s: number; l: number };

export const score: CustomResponseScore<HslValue> = (value, _values, _response, expected) => {
  if (!value || !expected) return null;
  const goal = expected as HslValue;
  const picked = hsl(value.h, value.s / 100, value.l / 100).rgb();
  const target = hsl(goal.h, goal.s / 100, goal.l / 100).rgb();
  // The distance between the two colors, from 0 (the same) to 1 (black and white).
  const distance = Math.hypot(picked.r - target.r, picked.g - target.g, picked.b - target.b) / (255 * Math.sqrt(3));
  // Full credit for the exact color, falling to 0 a quarter of the way across the color space.
  return Math.max(0, 1 - distance / 0.25);
};
```

By default, only a score of `1` counts as correct. To let a close answer count, set `correctnessThreshold` on the correct answer. The demo accepts a score of 0.9 or more, about 3° of hue away, and turns on `provideFeedback`, so participants can select **Check Answer** to see their score:

```json title="public/demo-custom-form-elements/config.json"
"correctAnswer": [
  {
    "id": "color",
    "answer": { "h": 28, "s": 85, "l": 55 },
    "correctnessThreshold": 0.9
  }
],
"provideFeedback": true
```

Try the [color trial](https://revisit.dev/study/demo-custom-form-elements/reviewer-color-match) in the demo. See [Custom Scoring](./answers-trainings.md#custom-scoring) for more on scores and thresholds.

## Replays

In a replay, reVISit renders the element with the recorded answers, with `disabled` and `isAnalysis` set to `true`. Make sure the element still shows the answer clearly when disabled. Three things to watch for:

- Some Mantine inputs change when disabled. A disabled `Slider`, for example, hides its thumb, so a replay shows no position. The demo's [rating slider](https://github.com/revisit-studies/study/blob/main/src/public/demo-custom-form-elements/assets/SmileySlider.tsx) and [color picker](https://github.com/revisit-studies/study/blob/main/src/public/demo-custom-form-elements/assets/HslColorPicker.tsx) override this with `styles={{ thumb: { display: 'flex' } }}`.
- If your element dims itself when disabled, skip the dimming when `isAnalysis` is `true`, so the recorded answer stays easy to see.
- Disabled Mantine inputs are greyed out. In a replay, prefer `readOnly` for inputs that have it, such as `NumberInput` and `Textarea`, and keep buttons enabled but ignore their clicks while `disabled` is `true`, as the shape buttons above do.

## Provenance Tracking

Custom form elements use the same response system as built-in form elements, so their answers take part in the standard saving and [provenance](../recording/provenance-tracking.md) flow. reVISit records each answer you store and replays the element from those answers, so:

- Store every change through `field.setValue(...)`, and call `field.onBlur()` when the participant finishes interacting with the element, so validation and touched-state behavior work as expected.
- Render the element only from `value` and `parameters`. State the element keeps for itself isn't recorded, so a replay can't show it.
- Store only real changes. During a drag, for example, skip values that are the same as the current answer, as the demo's [clock dial](https://github.com/revisit-studies/study/blob/main/src/public/demo-custom-form-elements/assets/ClockDial.tsx) does, so the provenance record isn't filled with repeats.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "Custom Form Elements Demo", url: "https://revisit.dev/study/demo-custom-form-elements/"}
  ]}
  codeLinks={[
    {name: "Custom Form Elements Demo Code", url: "https://github.com/revisit-studies/study/tree/main/src/public/demo-custom-form-elements"},
    {name: "Custom Form Elements Demo Config", url: "https://github.com/revisit-studies/study/blob/main/public/demo-custom-form-elements/config.json"}
  ]}
  referenceLinks={[
    {name: "CustomResponse", url: "../../../typedoc/interfaces/CustomResponse/"},
    {name: "CustomResponseParams", url: "https://github.com/revisit-studies/study/blob/main/src/store/types.ts"},
    {name: "Mantine", url: "https://mantine.dev/"}
  ]}
/>
