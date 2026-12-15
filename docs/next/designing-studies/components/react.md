# React

A React component shows a stimulus you write in [React](https://react.dev/), for example an interactive visualization. ReVISit passes it data from your reVISit Spec, and the component can send answers back. Unlike [HTML components](./html.md), React components are built together with reVISit, so they can use the same libraries, such as Mantine and D3.

## Adding a React Component

A React component ([`ReactComponent`](../../typedoc/interfaces/ReactComponent.md)) has the type `react-component` and a `path` to a `.tsx` file. Put the file in `src/public/your-study/assets/`; the `path` is relative to `src/public/`, not to `public/`:

```json title="public/demo-react/config.json"
"bar-chart-1": {
  "type": "react-component",
  "path": "demo-react/assets/BarChart.tsx",
  "response": []
}
```

:::note[Why `src/public/` and not `public/`?]
Files in `public/` are served to the browser as they are, so they can't contain TypeScript or JSX. React components are code that has to be compiled with the rest of reVISit. When reVISit builds, it compiles every script in `src/public/` and loads each one only when a study needs it. That's also why your component can import React, Mantine, D3, and reVISit's types like any other part of the app. Your reVISit Spec and other files, such as images and Markdown, stay in `public/`.
:::

If reVISit can't find the file, the parser reports an **Unresolved path** error before the study starts; see [Unresolved React Component Paths](../testing/parser-errors.md#unresolved-react-component-paths).

The file's default export is the component. ReVISit passes it these props, described by the [`StimulusParams`](https://github.com/revisit-studies/study/blob/main/src/store/types.ts) type:

| Prop | What it's for |
| --- | --- |
| `parameters` | The component's `parameters` from the reVISit Spec. |
| `setAnswer` | Sends answers to reVISit. |
| `answers` | The participant's answers so far. |
| `globalVariables`, `registerGlobalStoreUpdater` | Read and update [global variables](../sequences/global-variables.md#read-and-update-values-in-react). |
| `useTrrack`, `provenanceState` | Record interactions and show replayed states; see [Provenance Tracking](../recording/provenance-tracking.md#react-stimuli). |
| `factorDefinitions` | The study's [factors](../sequences/factors.md), by name. |

## Sending Data to and from reVISit

A React component exchanges data with reVISit through its props. It takes three steps:

1. Put the component in `src/public/` and point the `path` to it.
2. Read the component's `parameters` from the `parameters` prop.
3. Send answers with `setAnswer`.

As an example, the React demo shows a bar chart. Each trial passes in different bars, and participants answer by clicking one of them:

![The React demo's bar chart with eight bars, one of them negative, colored from dark red to steel blue](./img/react-bar-chart.png)

The component draws the bars it receives and sends the value of the clicked bar back as the answer. It's the same chart as in the [HTML demo](./html.md#sending-data-to-and-from-revisit), so you can compare both approaches:

```tsx title="src/public/demo-react/assets/BarChart.tsx"
import { useState } from 'react';
import * as d3 from 'd3';
import { StimulusParams } from '../../../store/types';

// 1. React stimuli live in src/public/. The config's "path" is relative to that folder, so this
// file, src/public/demo-react/assets/BarChart.tsx, is "demo-react/assets/BarChart.tsx" there.

// The shape of this component's "parameters" in the study config.
interface BarChartParams {
  barData: number[];
}

// Must match the id of a response with "type": "reactive" in the study config.
const RESPONSE_ID = 'selected-bar';

const width = 750;
const height = 400;
const padding = 25;

function BarChart({ parameters, setAnswer }: StimulusParams<BarChartParams>) {
  // 2. Receive the component's "parameters" from the study config. That is how one
  // component serves several trials with different data.
  const { barData } = parameters;
  const [selected, setSelected] = useState<number | null>(null);

  const extent = d3.max(barData, Math.abs) ?? 1;
  const xScale = d3.scaleLinear()
    .domain([Math.min(0, d3.min(barData) ?? 0), Math.max(0, d3.max(barData) ?? 0)])
    .range([0, width])
    .nice();
  const yScale = d3.scaleBand<number>()
    .domain(d3.range(barData.length))
    .range([0, height])
    .padding(0.15);
  const formatTick = xScale.tickFormat();
  const color = d3.scaleLinear<string>()
    .domain([-extent, 0, extent])
    .range(['darkred', 'lightgray', 'steelblue']);

  const selectBar = (index: number) => {
    setSelected(index);
    // 3. Send the clicked value to reVISit as the answer. Call it as often as you like:
    // the last value counts, reVISit shows it below the chart, and Next unlocks.
    setAnswer({ status: true, answers: { [RESPONSE_ID]: barData[index] } });
  };

  return (
    <svg
      viewBox={`0 0 ${width + 2 * padding} ${height + 2 * padding}`}
      style={{ display: 'block', width: '100%', maxWidth: width + 2 * padding }}
    >
      <g transform={`translate(${padding},${padding})`}>
        {barData.map((value, index) => (
          <rect
            key={index}
            className="bar"
            x={xScale(Math.min(0, value))}
            y={yScale(index)}
            width={Math.abs(xScale(value) - xScale(0))}
            height={yScale.bandwidth()}
            fill={color(value)}
            stroke={selected === index ? 'currentColor' : 'none'}
            strokeWidth={2}
            style={{ cursor: 'pointer' }}
            onClick={() => selectBar(index)}
          />
        ))}
        <g transform={`translate(0,${height})`}>
          <line x1={0} x2={width} stroke="currentColor" />
          {xScale.ticks().map((tick) => (
            <g key={tick} transform={`translate(${xScale(tick)},0)`}>
              <line y2={6} stroke="currentColor" />
              <text y={20} textAnchor="middle" fontSize={10} fill="currentColor">{formatTick(tick)}</text>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

export default BarChart;
```

Try the [bar chart trial](https://revisit.dev/study/demo-react/reviewer-bar-chart-1) in the React demo.

`setAnswer` takes two values:

- `answers` holds the values. Each key must match the `id` of a response with the type `reactive` ([`ReactiveResponse`](../../typedoc/interfaces/ReactiveResponse.md)). ReVISit shows the latest value below the stimulus.
- `status` says whether the answer is complete. Because responses are required by default, **Next** stays disabled until the component reports `status: true`. If participants select **Next** first, they see: “Please complete the stimulus interaction to continue.”

```json title="public/demo-react/config.json"
"bar-chart-1": {
  "type": "react-component",
  "path": "demo-react/assets/BarChart.tsx",
  "instruction": "Click on the largest bar.",
  "instructionLocation": "aboveStimulus",
  "parameters": {
    "barData": [0.32, 0.01, 1.2, 1.3, 0.82, 0.4, 0.3]
  },
  "response": [
    {
      "id": "selected-bar",
      "prompt": "Your selected answer:",
      "location": "belowStimulus",
      "type": "reactive"
    }
  ],
  "correctAnswer": [
    { "id": "selected-bar", "answer": 1.3 }
  ]
}
```

A reactive response can have a [correct answer](../responses/answers-trainings.md) like any other response. To require a particular value before participants can continue, use `requiredValue`; see [Requiring a Specific Answer](../responses/validation-and-conditional-questions.md#from-a-stimulus). You can also add regular questions to the same component, as in the [second bar chart trial](https://revisit.dev/study/demo-react/reviewer-bar-chart-2), which adds a radio question below the chart.

## Reusing the Component Across Trials

Because the chart reads its data from `parameters`, one component can serve many trials. Put the shared settings in a [base component](../../getting-started/how-does-it-work.md#base-components-and-inheritance) and give each trial only its own instruction and data:

```json title="public/demo-react/config.json"
"baseComponents": {
  "bar-chart": {
    "type": "react-component",
    "path": "demo-react/assets/BarChart.tsx",
    "instructionLocation": "aboveStimulus",
    "response": [
      {
        "id": "selected-bar",
        "prompt": "Your selected answer:",
        "location": "belowStimulus",
        "type": "reactive"
      }
    ]
  }
},
"components": {
  "bar-chart-1": {
    "baseComponent": "bar-chart",
    "instruction": "Click on the largest bar.",
    "parameters": { "barData": [0.32, 0.01, 1.2, 1.3, 0.82, 0.4, 0.3] }
  },
  "bar-chart-2": {
    "baseComponent": "bar-chart",
    "instruction": "Click on the smallest bar.",
    "parameters": { "barData": [1.2, 1.2, 1.2, 1.3, 0.82, 0.4, -0.3, 0.3] }
  }
}
```

With [factors](../sequences/factors.md), the trials and their parameters can also be generated instead of listed by hand.

## More

- **Provenance:** to record interactions and replay them, create a Trrack instance with the `useTrrack` prop. ReVISit then records every change automatically, and `provenanceState` holds the state to show during replay. The [React Stroop demo](https://revisit.dev/study/demo-react-trrack/) shows this; see [Provenance Tracking](../recording/provenance-tracking.md#react-stimuli).
- **Global variables:** read values that change during the study from `globalVariables`, and propose updates with `registerGlobalStoreUpdater`. See [Read and Update Values in React](../sequences/global-variables.md#read-and-update-values-in-react).
- **A larger example:** the [graphical perception study](https://revisit.dev/study/example-cleveland/) uses React components for bar, pie, stacked bar, and bubble charts, with shared helper components for axes and marks.
- **Libraries and styling:** reVISit uses React 19, so use libraries that support it. When adapting older components, see the [React 19 upgrade guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide). For Mantine and styles, see [Styling Custom React Components](../appearance/applying-style.md#styling-custom-react-components).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "React Demo", url: "https://revisit.dev/study/demo-react/"}
  ]}
  codeLinks={[
    {name: "React Demo Code", url: "https://github.com/revisit-studies/study/tree/main/src/public/demo-react"}
  ]}
  referenceLinks={[
    {name: "ReactComponent", url: "../../../typedoc/interfaces/ReactComponent/"},
    {name: "ReactiveResponse", url: "../../../typedoc/interfaces/ReactiveResponse/"},
    {name: "React", url: "https://react.dev/"},
    {name: "D3.js", url: "https://d3js.org/"}
  ]}
/>
