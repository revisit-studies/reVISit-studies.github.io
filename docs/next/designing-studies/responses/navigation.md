# Navigation

You can customize the navigation buttons participants use to move through your study. Set these options in `uiConfig` to apply them to the whole study, or on an individual component to override them there.

## Alignment

Use `nextButtonAlignment` to align the navigation action group—Previous, [Check Answer](./answers-trainings.md#check-answer), and Next—at the left, center, or right of its current location. The default is `"right"`. This setting changes only the group's alignment; it does not change the order, location, or behavior of the buttons.

Set it in `uiConfig` to use the same alignment throughout the study. Set it on an individual component to override the global value for that component. Study Config validation accepts only `"left"`, `"center"`, and `"right"`.

To see a left-aligned **Next** button, open the [Form Elements Demo](https://revisit.dev/study/demo-form-elements) and go to **Next Button Alignment** page. See the [demo's Study Config](https://github.com/revisit-studies/study/blob/main/public/demo-form-elements/config.json) for the configuration.

```json title="public/study-name/config.json"
{
  "uiConfig": {
    "nextButtonAlignment": "center"
  },
  "components": {
    "consent": {
      "type": "questionnaire",
      "nextButtonAlignment": "left",
      "response": []
    }
  }
}
```

![Next Button Alignment demo with the Next button aligned to the left of the main content area](./img/answers-trainings/next-button-alignment-left.png)

## Next

The next button offers several customization options. You can change the button text using `nextButtonText` (e.g., “Continue”, “Next Question”) and control its location with `nextButtonLocation`.

ReVISit automatically disables **Next** while the current stimulus asset is loading or has a detected loading failure. This also blocks forward navigation with Enter, automatic advancement, and the timeout **Proceed** action. **Previous** remains available when configured. Once the asset loads successfully, the component's response validation and timing settings apply. See [Missing Stimulus Files](../testing/missing-stimulus-files.md) if a stimulus fails to load.

To enable keyboard navigation, set `nextOnEnter` to `true`, which allows participants to press Enter to move to the next question. In a training component where **Check Answer** is available, Enter checks the answer first; otherwise, it moves to the next question.

For timing control, you can use `nextButtonEnableTime` to delay when the button becomes clickable, which helps ensure participants have time to read the content, and `nextButtonDisableTime` to set a time limit after which the button becomes disabled, which is useful for time-limited tasks.

You can also combine `nextButtonDisableTime` with `timeoutReject` to automatically reject participants who do not click the next button within the time limit. This setup is useful for enforcing strict time constraints in tasks or training phases.

Stimulus loading does not pause these timers, including rejection through `timeoutReject`.

![Next button](./img/next-button.png)

```json title="public/study-name/config.json"
"uiConfig": {
  ...
  "timeoutReject": true
},
"components": {
  "timed-task": {
    "type": "questionnaire",
    "nextButtonText": "Continue",
    "nextOnEnter": true,
    "nextButtonEnableTime": 2000,
    "nextButtonDisableTime": 30000,
    "response": [
      {
        "id": "q1",
        "prompt": "Answer within 30 seconds",
        "type": "shortText"
      }
    ]
  }
}
```

## Hiding the Next Button

Set `hideNextButton` to `true` on a component to hide its **Next** button. It defaults to `false` and can't be set in `uiConfig`. Make sure the Participant still has a way to continue:

- Hiding the button doesn't turn off Enter. With `nextOnEnter` set to `true`, Enter still moves to the next step (or checks the answer first, as described [above](#next)).
- On a component with a `buttons` response that [advances automatically](./forms.md#advancing-automatically-after-a-selection), selecting a button moves on without **Next**. ReVISit still shows **Next** when the Participant has to continue manually, such as when the auto-advancing response is optional and unanswered, or when its answer comes from a URL parameter through `paramCapture`.

**Previous** and **Check Answer** are not affected by this setting.

```json title="public/study-name/config.json"
"components": {
  "quick-judgment": {
    "type": "questionnaire",
    "hideNextButton": true,
    "response": [
      {
        "id": "same-or-different",
        "prompt": "Are the two charts the same?",
        "type": "buttons",
        "autoAdvanceToNextStep": true,
        "options": ["Same", "Different"]
      }
    ]
  }
}
```

## Automatically Advance After a Timeout

To move a Participant to the next component after a time limit, set `nextButtonAutoAdvanceTime` on an individual component. You can also set these fields in a `baseComponents` entry and inherit them in components that use that base component.

```json title="public/study-name/config.json"
{
  "components": {
    "timed-task": {
      "type": "questionnaire",
      "nextButtonAutoAdvanceTime": 60000,
      "nextButtonAutoAdvanceWarningTime": 10000,
      "nextButtonAutoAdvanceWarningMessage": "Moving on in {seconds} {unit}. Your response will not be saved.",
      "response": [
        {
          "id": "q1",
          "prompt": "Answer within one minute",
          "type": "shortText"
        }
      ]
    }
  }
}
```

- `nextButtonAutoAdvanceTime` is the required time limit, in milliseconds.
- `nextButtonAutoAdvanceWarningTime` controls when the warning appears before the time limit. It defaults to `30000`; set it to `0` or a negative number to hide the warning.
- `nextButtonAutoAdvanceWarningMessage` optionally replaces the warning text. `{seconds}` becomes the rounded-up remaining time and `{unit}` becomes `second` or `seconds`. When neither placeholder is included, ReVISit appends its standard countdown text.

The default warning says: “You will be automatically advanced to the next component. Responses on this component will not be saved.”

Unlike `nextButtonDisableTime`, this setting actively moves the Participant forward. It does not merely disable **Next** and does not reject the Participant.

The timer continues while a stimulus asset loads, but automatic advancement waits until loading succeeds. If the time limit has already passed, the Participant can advance immediately when the asset becomes ready. A detected asset failure keeps automatic advancement blocked.

:::caution[Timeouts discard the current response]
When ReVISit auto-advances, it does not save the current component response. Use this only when intentionally discarding an incomplete response is acceptable. The stored component record includes its end time, `timedOut: true`, and an empty `answer` object.
:::

## Previous

You can enable the previous button by setting `previousButton` to `true`, which lets participants move back through earlier parts of the study if needed. You can also customize the button text with `previousButtonText`.

```json title="public/study-name/config.json"
"components": {
  "survey": {
    "type": "questionnaire",
    "previousButton": true,
    "previousButtonText": "Back",
    "response": [
      {
        "id": "q1",
        "prompt": "First question?",
        "type": "shortText"
      },
      {
        "id": "q2",
        "prompt": "Second question?",
        "type": "dropdown",
        "options": ["Option A", "Option B"]
      }
    ]
  }
}
```

![Previous button](./img/previous-button.png)

**Previous** moves within a session without redirects. When a Participant opens or reloads a study link, though, ReVISit resumes at the first unanswered step on their path (following any [skip logic](../sequences/study-sequences.md#skip-logic)) if the link points to a step before it or to a step that was already submitted. A Participant who reloads the page after going back with **Previous** is therefore moved forward to that unanswered step. This doesn't apply while [Development Mode](../../management/revisit-modes.md#development-mode) is on or in analysis replays.

:::warning
Test **Previous** with every interactive stimulus and recording type before collecting data. Custom stimuli must restore their saved state when a Participant returns to a trial. Without `globalVariables`, revisiting a trial can overwrite its provenance and recording assets. Studies with [Global Variables](../sequences/global-variables.md#previous-saving-and-analysis) preserve accepted submission history and associate recordings with each visit; changing an earlier answer can still invalidate later progress.
:::

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  demoLinks={[
    {name: "Form Elements Demo", url: "https://revisit.dev/study/demo-form-elements"}
  ]}
  codeLinks={[
    {name: "Form Elements Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-form-elements"}
  ]}
  referenceLinks={[
    {name: "UIConfig", url: "../../../typedoc/interfaces/UIConfig/"},
    {name: "BaseIndividualComponent", url: "../../../typedoc/interfaces/BaseIndividualComponent/"}
  ]}
/>
