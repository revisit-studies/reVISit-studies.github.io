# Correct Answers and Training

In reVISit, a [component](../../../typedoc/interfaces/BaseIndividualComponent) typically has a [response](../../../typedoc/interfaces/BaseResponse) that is recorded when a participant completes a task. Responses can be provided via form elements or via some other kind of payload through your custom component and a [ReactiveResponse](../../../typedoc/interfaces/ReactiveResponse).

Responses can optionally also be provided with an [Answer](../../../typedoc/interfaces/Answer) that captures what the correct response is, or with a scoring module at the response's `path`. These are used in several ways:

 * A checked response can be marked correct or incorrect; a custom scorer can also save a fractional score for export.
 * In the analysis interface, tasks will be shown as correct or incorrect depending on the answer.
 * Answers can be used to check the response during the experiment, which is useful for **training**.

### Understanding Response Status

When a response has neither a matching `correctAnswer` nor a scoring module, reVISit cannot evaluate whether it is correct. In sidebars and the Analyst task timeline, that response is shown with a gray checkmark and the tooltip “Response recorded; correctness not configured.” The gray checkmark confirms that the response was recorded; it does not indicate a correct answer. A green checkmark indicates a correct answer, and a red X indicates an incorrect answer.

:::info
For answers with degrees of correctness, attach a `score` module to the response's `path`. It can return a fractional score from `0` to `1`; a matching `correctAnswer` entry can set the minimum `correctnessThreshold` for treating that score as correct. See [Custom Scoring](#custom-scoring).
:::

## Specifying Answers and Trainings

When you develop an online study, it's often important to train participants well before they can take a study. Typically, you want to give them an example task, but also provide help and hints at first. Here we lay out possibilities to develop trainings in reVISit leveraging responses and answers.

For a working example, refer to [the demo](https://revisit.dev/study/demo-training/) and the [associated config](https://github.com/revisit-studies/study/tree/main/public/demo-training).

Here's a simple dropdown component asking what the most efficient visual mark is. The `correctAnswer` field contains an answer for the `q-mark-type` response that specifies that the correct answer is `Bar`.

An answer can include more than one accepted value. Use `acceptableAnswers` when several responses should be marked correct. You may also set `caseSensitive` and provide answer-specific `feedback`:

```json title="public/study-name/config.json"
"correctAnswer": [
  {
    "id": "q1",
    "answer": "Bar",
    "acceptableAnswers": ["bar chart", "bar graph"],
    "caseSensitive": false,
    "feedback": {
      "correctText": "That's right.",
      "incorrectText": "Look for the option that makes values easy to compare."
    }
  }
]
```

`answer` may be omitted when `acceptableAnswers` or a numeric bound defines the accepted response. Keep each answer's `id` matched to a response ID.

For checkbox and matrix responses, ReVISit can mark a response **partially correct** when it contains some, but not all, of the expected selections. The participant sees “Partially Correct” by default. A partial response is not treated as correct for training progression or the overall correct/incorrect result. For alternatives that should each count as fully correct, list each complete accepted response in `acceptableAnswers`; do not use it to describe partial credit.

Feedback can use a string or an array of messages for `correctText`, `incorrectText`, and `exhaustedText`. Arrays show the first message on the first answer-check attempt, then the next message on each attempt; the last message repeats for later attempts. Use `{attemptsUsed}` and `{attemptsLeft}` in a message to include the number of attempts used and remaining. `hints` can provide a progressive hint on each incorrect attempt while attempts remain; its last entry repeats on later attempts. `exhaustedText` replaces the incorrect message after the final attempt.

```json title="public/study-name/config.json"
"correctAnswer": [
  {
    "id": "q1",
    "answer": "Paris",
    "feedback": {
      "correctText": "Correct!",
      "incorrectText": [
        "Not quite. You have {attemptsLeft} attempts left.",
        "Try again; you have {attemptsLeft} attempt(s) left."
      ],
      "exhaustedText": "The correct answer is Paris.",
      "hints": ["It is in Europe.", "It is the capital of France."]
    }
  }
]
```

```json title="public/demo-training/config.json"
"simple-dropbox": {
  "type": "questionnaire",
  "response": [
    {
      "id": "q-mark-type",
      "type": "dropdown",
      "required": true,
      "prompt": "What is the most efficient visual mark?",
      "secondaryText": "Hint: it's not round.",
      "placeholder": "Choose mark",
      "options": [
        "Bar",
        "Bubble",
        "Pie",
        "Stacked Bar"
      ]
    }
  ],
  "correctAnswer": [
    {
      "id": "q-mark-type",
      "answer": "Bar"
    }
  ],
  "provideFeedback": true,
  "allowFailedTraining": false,
  "trainingAttempts": 4
}
```

The last three lines specify that this is used for training:

The `provideFeedback` field adds a “Check Answer” button to the UI, which checks the configured answer or response scorer.

![Screenshot of the drop-down box asking about the most efficient visual mark, with an incorrect answer (Bubble). A warning is displayed that the answer is incorrect and the participant has three more attempts.](./img/training-incorrect-answer.png)

The above screenshot shows an example for when the response was incorrect.

Optionally, you can specify that trainings have to be successfully completed with the `allowFailedTraining` flag. You can specify the number of attempts with the `trainingAttempts` field. When failing is not allowed and the participant exceeds the number of failed attempts, **the study will terminate**.

![Training failed](./img/training-failed.png)
If a user fails the training and `allowFailedTraining` is set to `false`, they’ll automatically be marked as rejected. After a 5-second delay, they’ll be taken to a “Training Failed” page that informs them that they didn’t meet the training requirements and cannot continue with the study.

### Feedback for Specific Options

For `radio`, `buttons`, `likert`, and single-select `dropdown` responses, `incorrectTextByValue` shows a different incorrect message depending on the option the Participant chose. Its keys are option values (for Likert scales, scale numbers such as `"3"`), and each value is a single message, which can use `{attemptsUsed}` and `{attemptsLeft}`. A choice without an entry uses `incorrectText`. After the final attempt, `exhaustedText` takes precedence when it is set. The option messages are ignored for other response types, including multiselect dropdowns, and when the Participant selected [“I don't know”](./forms.md#dont-know-option).

```json title="public/study-name/config.json"
"correctAnswer": [
  {
    "id": "typical-value",
    "answer": "median",
    "feedback": {
      "incorrectText": "Try again and consider what happens when one value is unusually large.",
      "incorrectTextByValue": {
        "mean": "The mean changes when an extreme value is added.",
        "range": "The range measures spread, not a typical value."
      }
    }
  }
]
```

### Numeric Ranges

`acceptableLow` and `acceptableHigh` accept any number in an inclusive range, which is useful for numerical and slider responses. You can set only one of them for a one-sided bound, and `answer` may be omitted.

If you also set a numeric `answer`, it is the preferred value. An in-range value that differs from it still counts as correct and lets the Participant continue, but answer checking shows **Almost Correct** feedback with the message: “You have answered the question almost correctly. The correct answer is 60, but your response is within an acceptable margin of error.” This message replaces `correctText`. Responses with a [custom scorer](#custom-scoring) don't show **Almost Correct**.

```json title="public/study-name/config.json"
"correctAnswer": [
  {
    "id": "estimate",
    "answer": 60,
    "acceptableLow": 55,
    "acceptableHigh": 65
  }
]
```

Here, `60` is correct, `57` is almost correct, and `70` is incorrect.

## Custom Scoring

For answers with degrees of correctness, write a scoring function. Set the response's `path` to a TypeScript or JavaScript module under the app's `src/public/` directory that exports `score`. The path is relative to `src/public/`, unlike image and stylesheet paths, which are relative to `public/`. The same module can also export a `validate` function; see [Custom Validation](./validation-and-conditional-questions.md#custom-validation).

For example, save this module as `src/public/my-study/assets/gradeEstimate.ts`:

```ts title="src/public/my-study/assets/gradeEstimate.ts"
export function score(value: unknown, _values: unknown, _response: unknown, expected?: unknown) {
  if (typeof value !== 'number' || typeof expected !== 'number') return 0;
  const error = Math.abs(value - expected);
  return Math.max(0, 1 - error / 10);
}
```

Then add the module path to a numerical response and an expected answer to the same component:

```json title="public/my-study/config.json (component excerpt)"
"estimate": {
  "type": "questionnaire",
  "provideFeedback": true,
  "response": [
    {
      "id": "estimate-value",
      "type": "numerical",
      "prompt": "Estimate the value shown in the chart.",
      "path": "my-study/assets/gradeEstimate.ts"
    }
  ],
  "correctAnswer": [
    {
      "id": "estimate-value",
      "answer": 50,
      "correctnessThreshold": 0.8
    }
  ]
}
```

`score` receives `(value, values, response, expected)`. `values` contains answers from the component, `response` contains this response's config, and `expected` is the configured answer, if any. A score may be `true` or `false` (converted to `1` or `0`), a number from `0` to `1`, or `null`. `null` falls back to ordinary `correctAnswer` matching when an answer is configured; without one, the response remains ungraded. An invalid score or a module that cannot load prevents answer checking and shows an error.

Here, an estimate of `52` scores `0.8` and meets the `0.8` threshold. `correctnessThreshold` belongs on the matching `correctAnswer` entry, accepts `0` through `1`, and defaults to `1`. A score below the threshold can still earn partial credit and appears as partially correct during answer feedback.

A response with a `score` export can be graded even when the component has no `correctAnswer` entry. Set `provideFeedback: true` on the component to let Participants check that scorer-only response. Without an expected answer, the scorer's fourth argument is `undefined`, and the correctness threshold is the default `1`. If you need a lower threshold, add a matching `correctAnswer` entry with `correctnessThreshold` from `0` to `1` (default `1`). A score at or above the threshold counts as correct. A positive score below it is shown as **Partially Correct**, with the rounded percentage in feedback, but does not pass training. A score of `0` is incorrect. The same threshold determines `visibleIf` comparisons using `isCorrect`.

![Participant feedback showing a partially correct custom score and percentage](./img/answers-trainings/partial-score-feedback.png)

The Analyst timeline and sidebar correctness status use the checked result; the tidy CSV `score` column holds saved fractional custom scores as rounded percentage text. See [Data Export](../../analysis/data-export.md#download-as-tidy-csv). When a Participant selects **Next**, ReVISit calculates and saves a custom score for an answered response with a scoring module, even if the Participant did not select **Check Answer** and even if the response has no `correctAnswer`. **Check Answer** can save the score earlier. A blank tidy `score` means no custom score was saved for that response, such as when it was unanswered or had no scoring module.

### Scoring Against Values from the Stimulus

A fixed `correctAnswer` only works when the reVISit Spec knows the answer ahead of time. If an [HTML stimulus](../components/html.md) decides the answer at runtime, for example by picking a condition at random, send that value back with `Revisit.postAnswers` and compare against it in `score`. The value doesn't need a matching response: `values` includes every key the page sends.

In this Stroop-style trial, the page picks an ink color at random and sends it back. The trial also saves the ink color with the answer:

```html title="public/my-study/assets/stroop.html (script excerpt)"
<script src="../../revisitUtilities/revisit-communicate.js"></script>
<script>
  const colors = ['red', 'green', 'blue'];
  const inkColor = colors[Math.floor(Math.random() * colors.length)];
  // ... draw a color word in inkColor ...
  Revisit.postAnswers({ inkColor });
</script>
```

Participants answer with buttons in the reVISit Spec, and the buttons response points at a scoring module:

```json title="public/my-study/config.json (component excerpt)"
"stroop-trial": {
  "type": "website",
  "path": "my-study/assets/stroop.html",
  "provideFeedback": true,
  "response": [
    {
      "id": "selected-color",
      "type": "buttons",
      "prompt": "What color is the ink?",
      "location": "belowStimulus",
      "options": ["red", "green", "blue"],
      "path": "my-study/assets/scoreInkColor.ts"
    }
  ]
}
```

```ts title="src/public/my-study/assets/scoreInkColor.ts"
export function score(value: unknown, values: Record<string, unknown>) {
  if (typeof values.inkColor !== 'string') return null;
  return value === values.inkColor;
}
```

Returning `null` before the page has sent `inkColor` leaves the response ungraded instead of marking it incorrect.

## Check Answer

When you set `provideFeedback` to `true` on a component with a `correctAnswer` or response scoring module, a “Check Answer” button appears next to the Next button. Participants can click this button to see if their answer meets the correctness threshold before moving on.

Answer-level `feedback` also enables answer checking when the component does not set `provideFeedback`. An explicit component value of `provideFeedback: false` disables it, even when an answer has feedback. If neither answer-level feedback nor a component setting enables feedback, ReVISit uses `uiConfig.provideFeedback`.

If a required or invalid response needs attention, **Check Answer** reveals the same validation errors as **Next**. This does not consume a training attempt.

The Check Answer button uses `trainingAttempts` to limit how many times participants can check their answer. When a participant gets the answer right, the Check Answer button turns off and the Next button turns on. If you set `trainingAttempts` to a number, the button turns off after that many tries.

Check Answer attempts and feedback status are saved, so refreshing the page does not reset a participant's attempts or feedback.

You can choose what happens when participants fail training by setting `allowFailedTraining`. It defaults to `true`: after using all attempts, participants can continue with an incorrect answer and are shown the accepted answer. Set it to `false` to prevent continuing after failed attempts. `trainingAttempts` defaults to `2`; set it to `-1` for unlimited attempts, which requires a correct answer and does not reveal the answer after a failed attempt.

If you set `hideCheckAnswerButton` to `true`, ReVISit checks the answer when the participant selects **Next**, instead of showing a separate **Check Answer** button. The participant still receives feedback and the configured attempt rules apply.

```json title="public/study-name/config.json"
"components": {
  "training-task": {
    "type": "questionnaire",
    "provideFeedback": true,
    "trainingAttempts": 3,
    "allowFailedTraining": false,
    "correctAnswer": [
      {
        "id": "q1",
        "answer": "Correct Answer"
      }
    ],
    "response": [
      {
        "id": "q1",
        "prompt": "What is the correct answer?",
        "type": "dropdown",
        "options": ["Correct Answer", "Wrong Answer", "Another Wrong Answer"]
      }
    ]
  }
}
```

![Check Answer button](./img/check-answer-button.png)

For how participants move between components, see [Navigation](./navigation.md). To give participants instructions they can open during training, see [Help Text](../components/help-text.md).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "Training Demo", url: "https://revisit.dev/study/demo-training/"},
    {name: "Answer Validation and Feedback Demo", url: "https://revisit.dev/study/demo-answer-feedback/"}
  ]}
  codeLinks={[
    {name: "Training Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-training"},
    {name: "Answer Validation and Feedback Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-answer-feedback"}
  ]}
  referenceLinks={[
    {name: "BaseResponse", url: "../../../typedoc/interfaces/BaseResponse/"},
    {name: "Answer", url: "../../../typedoc/interfaces/Answer"}
  ]}
/>
