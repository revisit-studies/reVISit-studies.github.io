# Validation and Conditional Questions

Validation decides whether a participant can continue. When they select **Next**, reVISit checks that every required response is answered and that each answer is in the expected form: for example, that an email address is a valid email address, a number is within bounds, or a text has the right length. If a required response is missing or invalid, the participant can't continue; invalid answers to optional responses show feedback but don't block **Next**.

Validation is not about whether an answer is correct in the sense of your study. A valid answer can still be wrong, and a wrong answer is recorded like any other. To mark answers as correct or incorrect, give feedback, or train participants, see [Correct Answers and Training](./answers-trainings.md). 

This page also shows how to show questions only when another answer meets a condition. For the available form elements, see [Forms](./forms.md).

## Requiring a Specific Answer

You can force participants to provide a specific answer value using `requiredValue`. This is useful for consent, attention checks, training tasks, or ensuring participants read instructions carefully. The participant must provide an exact match with the specified value to proceed.

### In a Form

For single-select responses (`radio`, `shortText`, `longText`, `numerical`, etc.), `requiredValue` requires an exact match:

```json title="public/study-name/config.json"
{
  "id": "accept",
  "prompt": "Do you consent to the study and wish to continue?",
  "requiredValue": "Accept",
  "location": "belowStimulus",
  "type": "radio",
  "options": [
    "Decline",
    "Accept"
  ]
}
```

For multi-select responses (`checkbox`, `dropdown` with multiple selections), use an array in `requiredValue` to require exactly that set of selections:

```json title="public/study-name/config.json"
{
  "id": "multi-check",
  "prompt": "Please select both Option 1 and Option 2",
  "type": "checkbox",
  "options": ["Option 1", "Option 2", "Option 3"],
  "requiredValue": ["Option 1", "Option 2"]
}
```

For these checkbox and dropdown arrays, the system checks that the participant has selected exactly the specified values, in any order. If the participant selects different values or a different number of values, they will see a message asking them to select the required options.

Use `requiredLabel` together with `requiredValue` to supply a readable name for the expected answer in the validation message. It does not compare against option labels or impose a requirement by itself. For options with separate labels and values, put the stored value in `requiredValue`:

```json title="public/study-name/config.json"
{
  "id": "attention-check",
  "prompt": "Please select 'I agree' to continue",
  "type": "radio",
  "options": [
    { "label": "I agree", "value": "agree" },
    { "label": "I disagree", "value": "disagree" }
  ],
  "requiredValue": "agree",
  "requiredLabel": "I agree"
}
```

### From a Stimulus

A `reactive` response receives an answer from a [React](../components/react.md), [HTML](../components/html.md), or [Vega](../components/vega.md) stimulus. Add `requiredValue` to require a particular reported answer, and use `requiredLabel` to explain the expected value in the validation message:

```json title="public/study-name/config.json"
{
  "id": "selectedRegion",
  "type": "reactive",
  "prompt": "Select the West region in the visualization.",
  "required": true,
  "requiredValue": "west",
  "requiredLabel": "the West region"
}
```

Add this response to the component containing your stimulus, and have the stimulus report its selected region under the answer key `selectedRegion`. The answer must be `"west"` to pass this check. Reporting a successful stimulus interaction alone does not satisfy `requiredValue`; the stimulus must also send the matching answer. Follow the linked stimulus guide to connect your interaction to ReVISit.

:::info

Reactive values are compared without converting types: `3` and `"3"` are different. Arrays must match in order, and objects must match in structure and values. Use a simple string, number, or boolean when a single completion value is sufficient.

:::

## Input Validation

Input validation checks that an answer has the expected form before the participant can continue. Use the built-in options for text length, content and common formats, or write your own validation function.

### Text Length and Content

For `shortText` and `longText`, add any of these properties to the response:

- `minCharLength` and `maxCharLength` set the minimum and maximum number of characters, including spaces.
- `minWordLength` and `maxWordLength` set the minimum and maximum number of whitespace-separated words. Punctuation-only entries do not count as words.

Use nonnegative whole numbers, with the minimum no greater than the maximum. For required responses, maximum lengths must be greater than zero. Character counting uses JavaScript string length, so some symbols, such as emoji, can count as more than one character.

This response requires between 10 and 50 words, with a maximum of 500 characters:

```json title="public/study-name/config.json"
{
  "id": "explanation",
  "type": "longText",
  "prompt": "Explain your choice in 10–50 words.",
  "secondaryText": "Use no more than 500 characters.",
  "minWordLength": 10,
  "maxWordLength": 50,
  "maxCharLength": 500
}
```

For content rules, add a `textValidation` array. Every rule must pass; ReVISit checks rules in array order and displays the first failing rule's message.

- `matchesRegex`: Set `value` to a JavaScript regular expression pattern the answer must match.
- `contains`: Set `value` to text that must appear in the answer.
- `doesNotContain`: Set `value` to text that must not appear in the answer.
- `equals`: Set `value` to the complete expected answer.
- `doesNotEqual`: Set `value` to a complete answer to reject.

Text comparisons are case-sensitive and preserve spaces. Regex patterns are strings without surrounding `/` delimiters. Use `^` and `$` to match the entire answer, and double backslashes inside JSON: `\d` represents a digit in a regular expression.

```json title="public/study-name/config.json"
{
  "id": "text-validation-regex",
  "type": "shortText",
  "prompt": "Enter a code with three uppercase letters, a hyphen, and three digits.",
  "secondaryText": "For example: ABC-123. This response uses matchesRegex with the pattern ^[A-Z]{3}-\\d{3}$.",
  "placeholder": "ABC-123",
  "textValidation": [
    {
      "type": "matchesRegex",
      "value": "^[A-Z]{3}-\\d{3}$"
    }
  ]
}
```

Describe your expected format in `prompt` or `secondaryText` so Participants know how to correct an answer. Length checks run before built-in format checks, followed by the `textValidation` rules. Invalid regex syntax causes a Study Config error; correct the pattern before running the study.

![Entering ABC in the Form Elements Demo shows a validation message because the code does not match the required format.](./img/forms/text-validation.png)

### Built-in Formats

For common text formats, use `builtInValidation` on a `shortText` response:

- `email`: An address such as `test@revisit.dev`.
- `phoneNumber`: 7–15 digits, with an optional leading `+` and hyphens between digits; spaces and parentheses are not accepted.
- `usPhoneNumber`: Exactly `000-000-0000`: ten digits with two hyphens.
- `url`: An absolute URL beginning with `http://` or `https://`, with a valid hostname.

These checks validate formatting; they do not verify that an address, phone number, or website exists.

```json title="public/study-name/config.json"
{
  "id": "email",
  "type": "shortText",
  "prompt": "Enter your email address.",
  "placeholder": "participant@example.org",
  "builtInValidation": "email"
}
```

You can combine a built-in format with length and `textValidation` rules. The Form Elements Demo shows prompts and placeholders for each built-in format:

![Email, international phone number, US phone number, and URL fields with format instructions and example placeholders in the Form Elements Demo.](./img/forms/built-in-validation.png)

For dates and times, use the dedicated [`date` and `time` responses](./forms.md#dates-and-times).

### Custom Validation

For rules the built-in options don't cover, write a validation function. Any response type can set `path` to a TypeScript or JavaScript module under the app's `src/public/` directory. For built-in inputs, the module's `validate` export decides whether a Participant can continue; it does not replace the input UI. The path is relative to `src/public/`, unlike image and stylesheet paths, which are relative to `public/`.

For example, save this module as `src/public/my-study/assets/gradeEstimate.ts`:

```ts title="src/public/my-study/assets/gradeEstimate.ts"
export function validate(value: unknown) {
  return typeof value === 'number' && value >= 0
    ? null
    : 'Enter a number of 0 or greater.';
}
```

Then add the module path to the response:

```json title="public/my-study/config.json (component excerpt)"
"estimate": {
  "type": "questionnaire",
  "response": [
    {
      "id": "estimate-value",
      "type": "numerical",
      "prompt": "Estimate the value shown in the chart.",
      "path": "my-study/assets/gradeEstimate.ts"
    }
  ]
}
```

`validate` receives `(value, values, response)`. `values` contains answers from the component, so you can check another response, while `response` contains this response's config. A result of `null` or `true` passes; a nonempty string shows that error, and `false` shows a generic invalid-response message.

A separate response-function demo shows how a custom validation message appears after an invalid answer:

![Numerical response showing a custom validation error after an odd number](./img/forms/custom-validation-error.png)

The same module can also export a `score` function that grades answers. See [Custom Scoring](./answers-trainings.md#custom-scoring).

## Conditional Follow-up Questions

Use `visibleIf` to show a response only when another response in the **same component** satisfies a condition. For example, place this component inside your Study Config's `components` object and include `education` in your study sequence:

```json title="public/study-name/config.json"
{
  "education": {
    "type": "questionnaire",
    "response": [
      {
        "id": "attendedUniversity",
        "type": "radio",
        "prompt": "Did you attend university?",
        "options": [
          { "label": "Yes", "value": "yes" },
          { "label": "No", "value": "no" }
        ]
      },
      {
        "id": "universityName",
        "type": "shortText",
        "prompt": "Name of your university",
        "visibleIf": {
          "responseId": "attendedUniversity",
          "comparison": "equals",
          "value": "yes"
        }
      }
    ]
  }
}
```

In this example, selecting **Yes** reveals the university question, which is required by default. Selecting **No** or leaving the first question unanswered keeps it hidden.

The three properties in `visibleIf` define the condition:

- `responseId` identifies the question whose answer to check.
- `comparison` specifies the check. Here, `equals` checks for an exact match.
- `value` is the expected answer. Use the stored value (`"yes"`), not the displayed label (`"Yes"`).

### What Happens to Hidden Answers

If a Participant enters a university name and then selects **No**, ReVISit hides the university question and clears its answer. Hidden answers are omitted from the saved trial answers and do not block **Next** or correctness checks. Any associated **Other** text and **I don't know** selection are cleared too.

If the Participant selects **Yes** again, the previous university name is not restored. The question starts with its configured `default`, if any. Earlier interactions may still appear in replay history.

Try this sequence when testing your form: select **Yes**, enter a university name, then select **No**. Confirm that the follow-up disappears and that its answer is absent from the saved trial answers after continuing.

### Other Conditions

You can check answers from `radio`, `dropdown`, `buttons`, `checkbox`, `shortText`, `numerical`, or `date` responses in the same component. Choose the comparison that fits your question:

- `equals` or `doesNotEqual`: Check whether the answer matches a value. For checkboxes and multiselect dropdowns, use an array such as `["A", "B"]`; matching requires the same selections, regardless of order. For numerical answers, use a number such as `18`, without quotes.
- `contains`, `doesNotContain`, or `matchesRegex`: Check text in a single answer. These cannot check whether a checkbox selection contains an option.
- `lessThan`, `lessThanOrEqual`, `greaterThan`, or `greaterThanOrEqual`: Compare a `numerical` answer with a number.
- `isCorrect`: Check whether an answer is correct. Define `correctAnswer` on the component and set the condition's `value` to `true` or `false`. See [Correct Answers and Training](./answers-trainings.md).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "Form Elements Demo", url: "https://revisit.dev/study/demo-form-elements"}
  ]}
  codeLinks={[
    {name: "Form Elements Code", url: "https://github.com/revisit-studies/study/blob/main/public/demo-form-elements/"}
  ]}
  referenceLinks={[
    {name: "BaseResponse", url: "../../../typedoc/interfaces/BaseResponse"},
    {name: "Answer", url: "../../../typedoc/interfaces/Answer"},
    {name: "ShortTextResponse", url: "../../../typedoc/interfaces/ShortTextResponse"},
    {name: "ReactiveResponse", url: "../../../typedoc/interfaces/ReactiveResponse"}
  ]}
/>
