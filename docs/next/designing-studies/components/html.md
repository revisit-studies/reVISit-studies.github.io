# HTML

An HTML component shows a web page inside the study, in an iframe. Use it for stimuli you build yourself with HTML and JavaScript, for example a D3 visualization, or to embed an external website. The page can receive data from your reVISit Spec and send answers back.

## Adding an HTML Component

An HTML component ([`WebsiteComponent`](../../typedoc/interfaces/WebsiteComponent.md)) has the type `website` and a `path`. The path is either an HTML file relative to the `public` folder or the full URL of an external website:

```json title="public/demo-html/config.json"
"external-website": {
  "type": "website",
  "path": "https://ourworldindata.org/grapher/share-elec-by-source?time=1990..latest",
  "style": {
    "height": "600px"
  },
  "response": [
    {
      "id": "largest-increase",
      "prompt": "Which energy source's share of electricity has increased the most since 1990?",
      "location": "belowStimulus",
      "type": "dropdown",
      "options": ["Coal", "Gas", "Hydropower", "Solar", "Wind", "Oil", "Nuclear", "Other renewables", "Bioenergy"]
    }
  ]
}
```

Try the [external website trial](https://revisit.dev/study/demo-html/reviewer-external-website) in the HTML demo. Use [`style`](../appearance/applying-style.md) to set the iframe's size. Not every website allows embedding, and browsers can't always tell reVISit when an external page fails to load; see [Missing Stimulus Files](../testing/missing-stimulus-files.md#external-content).

Two more options apply to HTML files in your study:

- `templated`: set it to `true` to replace `{{placeholders}}` in the HTML file before it's shown. It's off by default because the whole file, including scripts, is processed as a template; read [Templating HTML Files](./templating.md#templating-html-files) before turning it on. To pass data to scripts, use `parameters` instead (see below).
- `colorMode`: `light` or `dark`. It defaults to the study's color mode, and only has an effect if your page supports color schemes.

## Sending Data to and from reVISit

Your HTML file can exchange data with reVISit through `revisit-communicate.js`. It takes three steps:

1. Include `revisit-communicate.js`. The path is relative to your HTML file and points to `public/revisitUtilities/`; from `public/your-study/assets/`, that's `../../revisitUtilities/revisit-communicate.js`.
2. Read the component's `parameters` with `Revisit.onDataReceive`.
3. Send answers with `Revisit.postAnswers`.

This bar chart from the HTML demo draws the bars it receives and sends the value of the clicked bar back as the answer:

```html title="public/demo-html/assets/bar-chart-interaction.html"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Interactive Bar Chart</title>
  <script src="https://d3js.org/d3.v7.min.js"></script>
  <!-- 1. Load revisit-communicate to exchange data with reVISit. -->
  <script src="../../revisitUtilities/revisit-communicate.js"></script>
</head>

<body>
  <svg></svg>

  <script>
    const width = 750;
    const height = 400;
    const padding = 25;
    // Must match the id of a response with "type": "reactive" in the reVISit Spec.
    const responseId = 'selected-bar';

    const svg = d3.select('svg')
      .attr('width', width + 2 * padding)
      .attr('height', height + 2 * padding);
    const chart = svg.append('g')
      .attr('transform', `translate(${padding},${padding})`);
    const xAxis = chart.append('g')
      .attr('transform', `translate(0,${height})`);

    function render(barData) {
      const xScale = d3.scaleLinear()
        .domain([Math.min(0, d3.min(barData)), Math.max(0, d3.max(barData))])
        .range([0, width])
        .nice();
      const yScale = d3.scaleBand()
        .domain(d3.range(barData.length))
        .range([0, height])
        .padding(0.15);

      chart.selectAll('.bar')
        .data(barData)
        .join('rect')
        .classed('bar', true)
        .attr('x', (d) => xScale(Math.min(0, d)))
        .attr('y', (d, i) => yScale(i))
        .attr('width', (d) => Math.abs(xScale(d) - xScale(0)))
        .attr('height', yScale.bandwidth())
        .style('fill', 'steelblue')
        .on('click', (event, d) => {
          // 3. Send the clicked value to reVISit as the answer. The last value counts.
          Revisit.postAnswers({ [responseId]: d });
        });

      xAxis.call(d3.axisBottom(xScale));
    }

    // 2. Receive the component's "parameters" from the reVISit Spec.
    Revisit.onDataReceive((parameters) => render(parameters.barData));
  </script>
</body>
</html>
```

Try the [bar chart trial](https://revisit.dev/study/demo-html/reviewer-bar-chart-1) in the HTML demo. The [React demo](./react.md#sending-data-to-and-from-revisit) draws the same chart as a React component. The [full demo file](https://github.com/revisit-studies/study/blob/main/public/demo-html/assets/bar-chart-interaction.html) also highlights the selected bar and adapts to dark mode.

To make a value from `Revisit.postAnswers` a response, add a response of type `reactive` ([`ReactiveResponse`](../../typedoc/interfaces/ReactiveResponse.md)) whose `id` matches the key the page sends. ReVISit shows the latest value below the stimulus, and because responses are required by default, **Next** stays disabled until the page has sent an answer. If participants select **Next** first, they see: “Please finish the embedded activity to continue.”

A key that doesn't match any response is still saved with the trial's answers, but reVISit doesn't show or validate it. Use such keys for values the page decides at runtime, such as a randomly chosen condition, and pass them to a scoring function; see [Scoring Against Values from the Stimulus](../responses/answers-trainings.md#scoring-against-values-from-the-stimulus). The page can't answer responses that reVISit renders itself, such as buttons or radio questions in the reVISit Spec. ReVISit ignores keys that match those responses.

```json title="public/demo-html/config.json"
"bar-chart-1": {
  "type": "website",
  "path": "demo-html/assets/bar-chart-interaction.html",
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

A reactive response can have a [correct answer](../responses/answers-trainings.md) like any other response. To require a particular value before participants can continue, use `requiredValue`; see [Requiring a Specific Answer](../responses/validation-and-conditional-questions.md#from-a-stimulus). You can also add regular questions to the same component, as in the [second bar chart trial](https://revisit.dev/study/demo-html/reviewer-bar-chart-2), which adds a radio question below the chart.

## Reusing the Page Across Trials

Because the chart reads its data from `parameters`, one HTML file can serve many trials. Put the shared settings in a [base component](../../getting-started/how-does-it-work.md#base-components-and-inheritance) and give each trial only its own instruction and data:

```json title="public/demo-html/config.json"
"baseComponents": {
  "bar-chart": {
    "type": "website",
    "path": "demo-html/assets/bar-chart-interaction.html",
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

## More Ways to Communicate

- **Global variables:** read values that change during the study with `Revisit.onGlobalVariablesReceive`, and propose updates with `Revisit.registerGlobalStoreUpdater`. See [Read and Update Values in HTML](../sequences/global-variables.md#read-and-update-values-in-html).
- **Provenance:** to record interactions with Trrack, create the instance with `Revisit.createTrrack`, and use `Revisit.onProvenanceReceive` to show replayed states. See [Provenance Tracking](../recording/provenance-tracking.md#website-and-iframe-stimuli).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "HTML Demo", url: "https://revisit.dev/study/demo-html/"}
  ]}
  codeLinks={[
    {name: "HTML Demo Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-html"}
  ]}
  referenceLinks={[
    {name: "WebsiteComponent", url: "../../../typedoc/interfaces/WebsiteComponent/"},
    {name: "BaseComponents", url: "../../../typedoc/type-aliases/BaseComponents/"},
    {name: "D3.js", url: "https://d3js.org/"}
  ]}
/>
