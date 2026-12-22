# Factors

Experiments typically involve a mixture of between- and within-subject conditions. As of version 3, reVISit supports `factors` that enable the declaration of [sequences](./study-sequences.md) with between- and within-subject variables using an expressive, declarative syntax. In other words, you can think of **factors as building blocks for creating complex experiment designs**.


## Declaring Factors

We demonstrate how factors can be used to create experiments by implementing the Stroop experiment. In a [Stroop test](https://en.wikipedia.org/wiki/Stroop_effect), a word for a color (e.g., *blue*, *red* etc.) is shown to a participant using a font color which may or may not be the same as the word (e.g., the word *red* could be displayed in blue font). In a study testing the Stroop effect, different color words are displayed using either neutral (matching) or incongruent font color (the font color does not match the color text). Thus, color here is a `factor`, which varies across stimuli in a within-subjects design.

In ReVISit, factors are declared in the top-level `factors` object of the Study Config:

```json title="public/study-name/config.json"
"factors": {
  "color": [
    "RED",
    "ORANGE",
    "YELLOW",
    "GREEN",
    "BLUE",
    "PURPLE",
    "PINK",
    "BROWN",
    "GRAY",
    "BLACK"
  ]
}
```

Which creates a `factor` with 10 levels: “RED”, “ORANGE”, “YELLOW”, “GREEN”, “BLUE”,“PURPLE”, “PINK”, “BROWN”, “GRAY”, “BLACK”. Levels can be strings, numbers, or booleans.

A second factor in the Stroop test is whether the font color is *neutral* or *incongruent*. This factor *combines* with `color` to determine the stimuli that is presented to participants. For instance, if `"color": "RED"` and `"congruence": "neutral"` then the font color will also be red; however if `"color": "RED"` and `"congruence": "incongruent"`, then the font color would be any of the other colors besides red.

```json title="public/study-name/config.json"
"factors": {
  "color": [...],
  "congruence": [
    "neutral",
    "incongruent"
  ]
}
```

## Actions – Combining Factors {/* #actions */}

In the previous step, we declared all the necessary factors for the experiment. However, we did not provide details on how the `factors` combine with each other. This is done by creating a new factor which is a result of an operation (`action`) performed on previously declared factor(s):

```json title="public/study-name/config.json"
"factors": {
  "color": [...],
  "congruence": [...],
  "stroopConditions": {
    "action": "cross",
    "factors": ["color", "congruence"]
  }
}
```

The `"cross"` action creates the Cartesian product of two or more `factors`. This results in 10 x 2 = 20 conditions, one for each unique combination of color and congruence. Each condition is a set of named parameters, such as `{ "color": "RED", "congruence": "neutral" }`. By default, each parameter is named after the factor it came from.

The list of possible `actions` include:

### Action: Cross
**cross**: creates a [Cartesian product](https://en.wikipedia.org/wiki/Cartesian_product) of two or more `factors`.

### Action: Zip
**zip**: pairs the levels of multiple factors by position. For example, a `zip` over 
```
"f1": ["x", "y", "z"], 
"f2": ["1", "2", "3"]
```
 results in three conditions: 
```
[{ "f1": "x", "f2": "1" }, 
{ "f1": "y", "f2": "2" },
{ "f1": "z", "f2": "3" }]
```
If the inputs have different lengths, ReVISit stops after the shortest one and shows a parser warning.

### Action: Concat
**concat**: concatenates the conditions of two or more factors in order. For example, given these factors:

```json
{
  "f1": ["x", "y", "z"],
  "f2": ["a", "b", "c"]
}
```

Concatenating `f1` and `f2` produces these conditions:

```json
[
  { "f1": "x" },
  { "f1": "y" },
  { "f1": "z" },
  { "f2": "a" },
  { "f2": "b" },
  { "f2": "c" }
]
```
Each condition keeps its original parameter names; `concat` does not rename them to the new factor's name.

### Action: Repeat
`repeat` repeats the conditions of the listed `factors` the number of times given by `numRepeats`.

### Actions: Keep and Remove
**keep** / **remove**: filter the conditions of an existing factor, given in `factor`. `keep` retains only the matching conditions, while `remove` filters them out. Select conditions with `condition`, an object of parameter values to match, or with `items`, a list of complete conditions or another factor expression.

### Action: Sample
**sample**: randomly selects `numSamples` conditions from the listed `factors` for each participant. Set `samplingStrategy` to `withoutReplacement` or `withReplacement`.

ReVISit selects a named sample once for each participant. Every factor block that references the same named sample uses that participant's same selected conditions, provided the blocks have the same eligible conditions. An inline sample is selected separately wherever it is used.


### Naming Output Parameters

For `cross` and `zip`, the optional `as` array renames the output parameters, with one name per input factor. This is required when you combine a factor with itself, as in the [markdown Stroop example](#stroop-color-experiment-using-only-markdown) below.

### Nesting

The `factors` listed in an action can be names of other factors or inline action objects, so actions can be nested. For example, `allPairs` pairs every color word with every ink color, and `incongruentPairs` removes the pairs where `word` and `inkColor` match:

```json title="public/study-name/config.json"
"allPairs": {
  "action": "cross",
  "factors": ["color", "color"],
  "as": ["word", "inkColor"]
},
"incongruentPairs": {
  "action": "remove",
  "factor": "allPairs",
  "items": {
    "action": "zip",
    "factors": ["color", "color"],
    "as": ["word", "inkColor"]
  }
}
```

### Ordering

A factor can also be an object with a `values` list and an optional `order` (for example `"random"`) and `numSamples`. The selected order is chosen once per participant and shared by every reference to that factor in the sequence.

In a factor block, `order: "random"` shuffles the selected conditions for that participant, including when the factor uses `sample`; components belonging to each condition stay together. `order: "latinSquare"` is not available on a factor block when its factor is sampled or otherwise ordered per participant. To use Latin-square selection with a subset, put `"order": "latinSquare"` and `"numSamples"` on the factor's `values` definition instead.


## Binding Factors to Components

In order to actually create experiment designs with different combinations of factors, they need to be “bound” to a component. A sequence block with `"type": "factor"` creates one copy of the listed component(s) for each condition of a factor. Going back to the Stroop test, let's assume that we have a base component `stroopTrial` which renders the stimuli.

```json title="public/study-name/config.json"
"baseComponents": {
  "stroopTrial": {
    "type": "website",
    "path": "study-name/assets/trial.html",
    ...
  }
},
"sequence": {
    "order": "fixed",
    "components": [
      "introduction",
      {
        "type": "factor",
        "id": "stroopTrials",
        "factor": "stroopConditions",
        "components": "stroopTrial",
        "order": "random"
      }
    ]
  }
```

`order` controls how the generated trials are ordered, using the same options as other [sequence blocks](./study-sequences.md). Each generated trial receives its condition as `parameters`, so the values of `color` and `congruence` are available to the component. 

In Markdown files, instructions, and prompts, use them as [templates](../components/templating.md), such as `{{color}}`. 

In HTML stimuli, read them with `Revisit.onDataReceive`, as shown below. See [HTML](../components/html.md) and [React](../components/react.md) for more details.

## Between-subject Factors

So far, we've only seen experiment designs where the factors vary within-subjects (such as the Stroop test, where both color and congruence vary within-subjects). However, in many experiments, we might want different participants to see different stimuli.

For example, consider an alternate version of the Stroop test where a participant is shown the stimuli in either a small font of 24px or large font of 48px, but not both. For such an experiment, the factor `fontSize` needs to vary between-subjects. This is specified with the top-level `betweenSubjects` list:

```json title="public/study-name/config.json"
"factors": {
  ...
  "fontSize": ["24px", "48px"]
},
"betweenSubjects": ["fontSize"],
...
```

Each participant is assigned one level of each between-subjects factor, which is passed to every component as a parameter (here, `{{fontSize}}`).

Use [Stage Management](../../management/stage-management.md#controlling-recruitment) to monitor counts for each combination of between-subject factor levels, enable or disable recruitment, and set allocation targets for each stage.

You can also use multiple factors as between-subjects factors, for example if you wanted to test the Stroop effect with different font sizes and different congruence conditions:

```
"betweenSubjects": ["fontSize", "congruence"]
```

This would create 2 x 2 = 4 between-subjects groups, where each participant sees only one combination of font size and congruence condition.

### Assigning Levels with Study Links

By default, reVISit assigns each participant's between-subjects levels automatically. To assign a level yourself, for example to recruit each group through a separate link, add the factor name and level as a URL parameter: `/path/to/study?fontSize=48px`. Each parameter pins one factor, and reVISit assigns the remaining between-subjects factors automatically. Like [URL conditions](./url-conditions.md), the link only takes effect when a new participant starts. [Stage](../../management/stage-management.md#controlling-recruitment) limits and disabled combinations still apply, so a link for a full or disabled combination shows an "Enrollment unavailable" message.

Number and boolean levels are written as is, such as `?trials=3`. If a factor has levels that are spelled the same but have different types, such as the string `"3"` and the number `3`, add a type prefix: `?trials=string:3` or `?trials=number:3`. A link with a value that matches no level, or more than one, shows an "Invalid study link" error instead of starting the study.

The study card on the landing page lists a copyable link for every combination of levels under **Factor links**, and offers a selector for each factor next to **Go to Study**. The card adds the prefix where it's needed.

Factors whose name reVISit already reads from the URL, such as `condition`, `participantId`, your [`urlParticipantIdParam`](../../data-and-deployment/connecting-to-external-platform.md), or a response's `paramCapture` name, can't be set from the link.

## Example

For the factors version of the Stroop test experiment, we simply need to display the `word` using a specific color. However, note that in the previous examples, we did not actually specify what the color would be if the stimuli was incongruent. There are two ways to go about this:

1. If the stimuli page is an HTML component, we can randomly select an incongruent color to display. The reason this requires the use of an HTML component is because we are programmatically sampling an incongruent color, which requires JavaScript and cannot be done in markdown.
2. We can modify the factors implementation to create a factor which provides both the word and its ink color, and then pass them as parameters.

We demonstrate both approaches below.

### Stroop Color Experiment using HTML

The [HTML Stroop demo](https://revisit.dev/study/demo-factors-html-stroop/) crosses `color` and `congruence` into `stroopConditions` as above, with five colors (`RED`, `YELLOW`, `GREEN`, `BLUE`, `BLACK`). Its base component is a `website` that shows the word, with a `buttons` response for the participant's answer. The response's `path` points to a module that scores the answer:

```json title="public/demo-factors-html-stroop/config.json"
"baseComponents": {
  "stroopTrial": {
    "type": "website",
    "path": "demo-factors-html-stroop/assets/trial.html",
    "response": [
      {
        "id": "response",
        "prompt": "Report the word's ink color, not the color named by the word.",
        "type": "buttons",
        "path": "demo-factors-html-stroop/assets/stroopScore.ts",
        "options": [
          { "label": "RED", "value": "RED", "key": "1" },
          ...
          { "label": "BLACK", "value": "BLACK", "key": "5" }
        ],
        "location": "belowStimulus"
      }
    ]
  }
}
```

The HTML file picks the ink color. `Revisit.onDataReceive` passes the trial's parameters and, as a second argument, the study's factor definitions, so an incongruent trial can pick another color from the same `color` factor. The page then posts `word` and `inkColor` with `Revisit.postAnswers`, so they are saved with the participant's answer:

```html title="public/demo-factors-html-stroop/assets/trial.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Stroop test</title>
    <!-- Load revisit-communicate to be able to send data to reVISit -->
    <script src="../../revisitUtilities/revisit-communicate.js"></script>
    <script>
      let inkColor;

      Revisit.onDataReceive((data, factorDefinitions) => {
        const word = data.color;
        // reVISit can resend the data when the page is restored, so pick the ink color only once.
        if (inkColor === undefined) {
          const otherColors = factorDefinitions.color.filter(color => color !== word);
          inkColor = data.congruence === "neutral"
            ? word
            : otherColors[Math.floor(Math.random() * otherColors.length)];
        }

        const stimuli = document.querySelector("p#stimuli");
        stimuli.innerHTML = word;
        stimuli.style.color = inkColor;

        Revisit.postAnswers({ word, inkColor });
      })
    </script>
  </head>

  <body>
    <p id="stimuli"></p>
  </body>
</html>
```

The scoring module compares the button the participant pressed with the posted ink color:

```ts title="src/public/demo-factors-html-stroop/assets/stroopScore.ts"
export function score(value: unknown, values: Record<string, unknown>): boolean | null {
  // The stimulus hasn't posted its ink color yet, so leave the response ungraded.
  if (typeof values.inkColor !== 'string') return null;
  return value === values.inkColor;
}
```

Scoring is optional: without the `path`, the buttons response still records the answer next to `word` and `inkColor`. See [Custom Scoring](../responses/answers-trainings.md#custom-scoring) for details.

### Stroop Color Experiment using *only* Markdown

Unlike HTML, markdown does not allow us to programmatically choose the color based on whether the condition is `neutral` or `incongruent`. Thus, we instead declare a factor which directly provides `word` and `inkColor`, by crossing `color` with itself and naming the two outputs with `as`. This version also uses `fontSize` as a between-subjects factor.

```json title="public/demo-factors-markdown-stroop/config.json"
"factors": {
  "color": ["RED", "YELLOW", "GREEN", "BLUE", "BLACK"],
  "fontSize": ["24px", "48px"],
  "stroopConditions": {
    "action": "cross",
    "factors": ["color", "color"],
    "as": ["word", "inkColor"]
  }
},
"betweenSubjects": ["fontSize"],
"baseComponents": {
  "stroopTrial": {
    "type": "markdown",
    "path": "demo-factors-markdown-stroop/assets/trial.md",
    ...
  }
},
"sequence": {
  "order": "fixed",
  "components": [
    "introduction",
    {
      "type": "factor",
      "id": "t",
      "factor": "stroopConditions",
      "components": "stroopTrial",
      "order": "random"
    }
  ]
}
```

This creates 5 x 5 = 25 trials: 5 congruent ones, where `word` and `inkColor` match, and 20 incongruent ones. The Markdown file uses the parameters as templates:

```md title="public/demo-factors-markdown-stroop/assets/trial.md"
<p style="font-size: {{fontSize}}; color: {{inkColor}}; line-height: 64px; margin: auto"><b>{{word}}</b></p>
```

To use only some of the incongruent conditions, combine `remove` (shown in [Actions](#actions)) to drop the congruent pairs with `sample` to select a subset of the rest.

See the full implementation [here](https://revisit.dev/study/demo-factors-markdown-stroop/).

### Incentivized Perception of Correlation

Next, we demonstrate how to declare an experiment with mixed between and within subjects factor in a Perception of Correlation study. In this [study](https://arxiv.org/pdf/2607.07463), participants are shown two scatterplots next to each other, and have to select the one with the greater correlation. There were four factors in this study: incentives (whether participants were given performance based incentives or just a flat payment structure) and the visual representation shown to participants were between-subject factors; the correlations of the two plots (`r1` and `r1 + delta`) were within-subject factors.

This experiment design only investigated a subspace of the correlation stimuli of prior work (see [Harrison et al.](https://www.cs.tufts.edu/~remco/publications/2014/InfoVis2014-JND.pdf) and [Cutler et al.](https://arxiv.org/abs/2508.03876)). Specifically, this study investigated fewer visualizations and only examined the “approach from above” i.e., where the stimuli of the baseline plot (`r = r1`) was always lower than the stimuli of the other plot (`r = r1 + delta` where `delta > 0`). In addition, unlike other studies in this area, this study did not use a staircase procedure.

```json title="public/incentives-corr/config.json"
"factors": {
  "incentive": ["base", "inc"],
  "vis": ["pcp", "scatter"],
  "r1": [0.3, 0.4, 0.5, 0.6, 0.7],
  "delta": [0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.12, 0.14, 0.18, 0.22, 0.26],
  "testTrials": {
    "action": "cross",
    "factors": ["r1", "delta"]
  }
},
"baseComponents": {
    "test": {
      "type": "website",
      "path": "incentives-corr/assets/05-test.html",
      "stylesheetPath": "incentives-corr/assets/task.css",
      "helpTextPath": "incentives-corr/assets/help-{{vis}}.md",
      "response": [
        {
          "id": "test",
          "prompt": "",
          "required": true,
          "type": "reactive",
          "location": "belowStimulus"
        }
      ],
      "correctAnswer": [
        {
          "id": "test",
          "answer": true
        }
      ]
    }
  },
  ...
  "betweenSubjects": ["incentive", "vis"],
  "sequence": {
    "order": "fixed",
    "components": [
      "introduction",
      "consent",
      "tutorial",
      ...
      "task-details",
      {
        "type": "factor",
        "id": "test",
        "factor": "testTrials",
        "order": "latinSquare",
        "components": "test"
      }
    ]
  }
```

There are a few things of note here:

First, factor values can be referenced in the `config.json` file itself; here, the `helpTextPath` uses `{{vis}}` so that each visualization condition shows a different help markdown file.

Second, all between-subjects factors are declared as a list; ReVISit automatically performs a cross operation over the levels of the between-subjects factors, so this study has 2 x 2 = 4 between-subjects groups. If you do not want all combinations of levels of the factors, create a composite factor with only the combinations you need (for example, with `zip` or `keep`), and then pass its name to `betweenSubjects` instead.

The HTML component used here receives the factors data, randomizes the order (i.e., whether the stimuli with the higher correlation will be displayed on the left or the right), and then uses javascript query selection to display the stimuli. In addition, in this example, we allow the user to respond to the stimuli both using click or keyboard (left or right arrows) interactions. We use `Revisit.postAnswers()` to record participant responses. The `test` key matches the `reactive` response ID, so its value is checked against the `correctAnswer`; the other keys are saved alongside it. The following is a simplified version of `05-test.html`:

```html title="public/incentives-corr/assets/05-test.html (simplified)"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Perception of Correlation</title>
    <!-- Load revisit-communicate to be able to send data to reVISit -->
    <script src="../../revisitUtilities/revisit-communicate.js"></script>
    <script>
      window.focus();

      let correct, corrLeft, corrRight;
      // Get data from the config file
      Revisit.onDataReceive((data) => {
        const r1 = Math.round(data.r1 * 100) / 100;
        const r2 = Math.round((data.r1 + data.delta)*100) / 100;

        const randomize = Math.round(Math.random());
        const order = randomize ? ["r1", "r2"] : ["r2", "r1"];

        correct = randomize ? 'right' : 'left'; // r2 > r1 always
        corrLeft = randomize ? r1 : r2;
        corrRight = randomize ? r2 : r1;

        const stimuliBaseURL = "https://raw.githubusercontent.com/revisit-studies/library-assets/v2/studies/incentives-corr/img/stimuli";
        const imgLeftURL = `${stimuliBaseURL}/${data.vis}-${order[0]}-${r1}_${r2}-size_100.jpg`;
        const imgRightURL = `${stimuliBaseURL}/${data.vis}-${order[1]}-${r1}_${r2}-size_100.jpg`;

        document.getElementById("stimuli-left").src = imgLeftURL; // set left image
        document.getElementById("stimuli-right").src = imgRightURL; // set right image
      })
    </script>
  </head>

  <body>
    <p>
      <span class="questionPrompt">Please select the visualization that appears to have a larger correlation.</span>
      <span class="requiredQuestion">*</span>
      <br/>
      <span class="questionSecondaryText">Click A or B, or use the left and right arrow keys.</span>
    </p>
    <!-- Instead of declaring the buttons in the config file, we declare the buttons here (see explanation above) -->
    <div class="stimuliContainer">
      <div id="option-left" class="imgContainer">
        <img id="stimuli-left"/>
        <button id="button-left">A</button>
      </div>
      <div id="option-right" class="imgContainer">
        <img id="stimuli-right"/>
        <button id="button-right">B</button>
      </div>
    </div>
  </body>

  <script>
    function submit(selected) {
      const isCorrect = selected == correct;
      Revisit.postAnswers({ "test": isCorrect, "selected": selected, "correct": isCorrect, "corrLeft": corrLeft, "corrRight": corrRight });
    }

    document.querySelectorAll("button").forEach((button) => {
      button.addEventListener('click', (e) => submit(e.target.id.split("-")[1]));
    })

    document.addEventListener('keydown', (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const selected = e.key.split("Arrow")[1].toLowerCase();
        document.querySelector(`#button-${selected}`).focus();
        submit(selected);
      }
    })
  </script>
</html>
```

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "Stroop Factors using only Markdown", url: "https://revisit.dev/study/demo-factors-markdown-stroop/"},
    {name: "Stroop Factors using HTML", url: "https://revisit.dev/study/demo-factors-html-stroop/"},
    {name: "Correlation", url: "https://revisit.dev/study/incentives-corr"}
  ]}
  codeLinks={[
    {name: "Stroop Factors using only Markdown", url: "https://github.com/revisit-studies/study/tree/main/public/demo-factors-markdown-stroop"},
    {name: "Stroop Factors using HTML", url: "https://github.com/revisit-studies/study/tree/main/public/demo-factors-html-stroop"},
    {name: "Correlation", url: "https://github.com/revisit-studies/study/tree/dev/public/incentives-corr"}
  ]}
  referenceLinks={[
    {name: "ReactiveResponse", url: "../../../typedoc/interfaces/ReactiveResponse"},
    {name: "Sequence", url: "../study-sequences"},
    {name: "WebsiteComponent", url: "../../../typedoc/interfaces/WebsiteComponent"},
    {name: "BaseComponents", url: "../../../typedoc/type-aliases/BaseComponents/"}
  ]}
/>
