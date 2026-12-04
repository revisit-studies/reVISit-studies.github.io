# Setting Up Your First Study

In this tutorial we will use the example of a simple survey. You will learn:

* How to set up your own copy of reVISit.
* How to write a simple reVISit spec with survey questions split into multiple pages.
* How to register your study with reVISit so it shows up on your local web-server.
* How to run the local webserver and access / preview your study.

:::info
It is easiest to use an IDE for developing reVISit studies. We suggest something like [VSCode](https://code.visualstudio.com/) since it has JSON autocomplete, which will make it much easier to write a reVISit Spec.

While this tutorial uses JSON, you can also write your configuration in YAML format.
:::

## Setting Up Repos and Files

After cloning your fork of the repository to your computer, you’ll see that the repository consists of many high level directories. For this tutorial, we will solely be working with the `public` directory. Start by making a new directory called `basic-questionnaire-study` in the `public` directory. Inside this folder, create another directory called `assets`. The assets directory will be where all of our various components are held.

Once that is done, we will make an intro markdown component. Create a file `introduction.md` in the `basic-questionnaire-study/assets` folder with the following contents:

```markdown title="public/basic-questionnaire-study/assets/introduction.md"
# Introduction

Welcome to our study. This is a basic questionnaire study. We will only ask you a few questions and then we will be done.
```

Next, let’s create a `help.md` file in the same folder, so that participants during the study are able to get help.

```markdown title="public/basic-questionnaire-study/assets/help.md"
# Help

This is a questionnaire. For each question, be sure to provide an answer and then click **Next** when you’re ready to move onto the next question.
```

## Writing a reVISit Spec

Now we are ready to create the configuration file for the study. This configuration defines how our study is laid out, provides some basic information about yourself (the creator), and describes which components will be added to the study.

Create a new file called `config.json` in `basic-questionnaire-study`. Then, copy and paste the following code into the new file.

```json title="public/basic-questionnaire-study/config.json"
{
    "$schema": "https://raw.githubusercontent.com/revisit-studies/study/dev/src/parser/StudyConfigSchema.json",
    "studyMetadata": {
        "title": "Basic Questionnaire Study",
        "version": "pilot",
        "authors": [
            "The reVISit Team",
            "You :)"
        ],
        "date": "2026-02-23",
        "description": "A simple questionnaire study",
        "organizations": [
            "University of Utah",
            "WPI"
        ]
    },
    "uiConfig": {
        "contactEmail": "your@email.com",
        "helpTextPath": "basic-questionnaire-study/assets/help.md",
        "logoPath": "revisitAssets/revisitLogoSquare.svg",
        "withProgressBar": true,
        "autoDownloadStudy": false,
        "withSidebar": true
    },
    "components": {
        "introduction": {
            "type": "markdown",
            "path": "basic-questionnaire-study/assets/introduction.md",
            "response": []
        },
        "first-question-set": {
            "type": "questionnaire",
            "response": [
                {
                    "id": "q1-name",
                    "prompt": "What is your first name?",
                    "required": true,
                    "location": "aboveStimulus",
                    "type": "longText",
                    "placeholder": "Please enter your first name"
                },
                {
                    "id": "q2-color",
                    "prompt": "What is your favorite color?",
                    "required": true,
                    "location": "aboveStimulus",
                    "type": "dropdown",
                    "placeholder": "Please choose your favorite color",
                    "options": ["Red", "Blue", "My favorite color is not shown here."]
                }
            ]
        },
        "second-question-set": {
            "type": "questionnaire",
            "response": [
                {
                    "id": "q3-satisfaction",
                    "prompt": "Rate your satisfaction with this survey from 1 (not enjoyable) to 5 (very enjoyable).",
                    "required": true,
                    "location": "aboveStimulus",
                    "type": "likert",
                    "leftLabel": "Not Enjoyable",
                    "rightLabel": "Very Enjoyable",
                    "numItems": 5
                }
            ]
        }
    },
    "sequence": {
        "order": "fixed",
        "components": [
            "introduction",
            "first-question-set",
            "second-question-set"
        ]
    }
}
```

The above code uses a [long text input](../../typedoc/interfaces/LongTextResponse), a [drop-down input](../../typedoc/interfaces/DropdownResponse), and a [likert scale input](../../typedoc/interfaces/LikertResponse/). The questions are split up into two "pages", the `first-question-set` and the `second-question-set`. The sequence is a simple linear sequence showing intro, first question and then second question set.

## Registering the Study

Now, our study is almost set up to view. The last step is to make sure that reVISit knows where to find your study. To do that, you will need to edit the `global.json` file in the `public` directory and add the following code to the `configs` object:

```json title="public/global.json"
"basic-questionnaire-study": {
	"path": "basic-questionnaire-study/config.json",
	"tab": "Tutorials"
}
```

The `tab` value must match a label in the top-level `tabs` array. The repository includes a **Tutorials** tab; if your file does not have it, add `{ "label": "Tutorials" }` to `tabs`, keeping any existing tabs.

After this, add `basic-questionnaire-study` at the start of the existing `configsList` array in the same file, keeping the other study IDs. This puts it first within the **Tutorials** tab. For example, if your list currently contains only `demo-html`, the updated property is:

```json title="public/global.json"
"configsList": [
    "basic-questionnaire-study",
    "demo-html"
]
```

To use a tab that is visible by default, change the tab order, or sort studies into groups, see [Configuring the Landing Page](../data-and-deployment/landing-page.md).

A `global.json` with just this study looks like this:

```json title="public/global.json"
{
  "$schema": "https://raw.githubusercontent.com/revisit-studies/study/dev/src/parser/GlobalConfigSchema.json",
  "configsList": ["basic-questionnaire-study"],
  "tabs": [{ "label": "Tutorials" }],
  "configs": {
    "basic-questionnaire-study": {
      "path": "basic-questionnaire-study/config.json",
      "tab": "Tutorials"
    }
  }
}
```

:::info
Study IDs in `global.json` can include dots, spaces, and other special characters, but reVISit cleans them for URLs by replacing dots (`.`), spaces, and slashes (`/`) with underscores (`_`). (e.g. `example.revisit/study` becomes `example_revisit_study`)
:::


## Running the Server

Start the server with `yarn serve` as described in [Installation](./installation.md), then open http://localhost:8080/. The **Tutorials** tab is hidden by default. To see your study, open the settings menu (the gear icon in the top bar) and select **Show tutorials**. Your browser remembers this choice. You can also open the study directly at http://localhost:8080/basic-questionnaire-study.

You should now see your study and be able to navigate quickly through it. However, your study is currently set up for development, so you won't be collecting any data yet. Go to the next getting started guide to learn how to enable data collection and download your data.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    demoLinks={[
        {name: "Form Elements Demo", url: "https://revisit.dev/study/demo-form-elements/"}
    ]}
    codeLinks={[
        {name: "Form Elements Code", url: "https://github.com/revisit-studies/study/tree/main/public/demo-form-elements"}
    ]}
    referenceLinks={[
        {name: "Component Block", url: "../../typedoc/interfaces/ComponentBlock/"},
        {name: "Long Text Response", url: "../../typedoc/interfaces/LongTextResponse/"},
        {name: "Dropdown Response", url: "../../typedoc/interfaces/DropdownResponse/"},
        {name: "Likert Response", url: "../../typedoc/interfaces/LikertResponse/"}
    ]}
/>
