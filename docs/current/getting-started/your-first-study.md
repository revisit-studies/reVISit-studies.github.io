# Setting Up Your First Study

In this tutorial, you build a simple survey in the copy of reVISit you set up in [Installation](./installation.md). You will learn how to:

* Write a simple reVISit Spec with questions split across multiple pages.
* Register your study so it appears on your local server.
* Preview your study.

## Quick Start with `yarn create-study`

The fastest way to start a new study is the `create-study` script. Run it from the root of your repository:

```bash
yarn create-study my-study --title "My Study" --author "Jane Doe"
```

The script creates `public/my-study/` with a `config.json` (an introduction page and one short-text question), plus `assets/introduction.md` and `assets/help.md`, and registers the study at the end of `configsList` and in `configs` in `public/global.json`. Run `yarn serve` and open [http://localhost:8080/my-study](http://localhost:8080/my-study) to see it.

- Run `yarn create-study` without arguments to be prompted for the study name and title.
- A name with spaces or other special characters, such as `"My Study"`, is turned into a folder name (`my-study`) and, unless you pass `--title`, used as the title.
- `--title` and `--author` are optional; the title defaults to the folder name in title case and the author to "The reVISit Team".
- `--no-global` creates the files without changing `public/global.json`.
- The script stops if the folder already exists; `--force` overwrites its scaffold files.

The rest of this tutorial creates a study by hand, so you can see what each of these files does.

## Creating the Study Files

Studies live in the `public` folder of your repository. Create a folder `public/basic-questionnaire-study`, and inside it an `assets` folder for the study's content files.

Next, create an introduction as a Markdown component: create a file `introduction.md` in the `basic-questionnaire-study/assets` folder with the following contents:

```markdown title="public/basic-questionnaire-study/assets/introduction.md"
# Introduction

Welcome to our study. This is a basic questionnaire study. We will only ask you a few questions and then we will be done.
```

Next, create a `help.md` file in the same folder. Participants can open it during the study as [help text](../designing-studies/components/help-text.md).

```markdown title="public/basic-questionnaire-study/assets/help.md"
# Help

This is a questionnaire. For each question, be sure to provide an answer and then click **Next** when you’re ready to move onto the next question.
```

## Writing a reVISit Spec

Now you are ready to create the configuration file for the study. It defines how your study is laid out, provides some basic information about you (the creator), and describes which components will be added to the study.

Create a new file called `config.json` in `basic-questionnaire-study`. Then, copy and paste the following code into the new file.

```json title="public/basic-questionnaire-study/config.json"
{
    "$schema": "https://raw.githubusercontent.com/revisit-studies/study/v3.1.0/src/parser/StudyConfigSchema.json",
    "studyMetadata": {
        "title": "Basic Questionnaire Study",
        "version": "pilot",
        "authors": [
            "The reVISit Team",
            "You :)"
        ],
        "date": "2026-12-14",
        "description": "A simple questionnaire study",
        "organizations": [
            "University of Utah",
            "WPI",
            "Graz University of Technology",
            "University of British Columbia"
        ]
    },
    "uiConfig": {
        "contactEmail": "your@email.com",
        "helpTextPath": "basic-questionnaire-study/assets/help.md",
        "logoPath": "revisitAssets/revisitLogoSquare.svg",
        "withProgressBar": true,
        "autoDownloadStudy": false,
        "withSidebar": false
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
                    "type": "shortText",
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

The spec uses a [short text input](../../typedoc/interfaces/ShortTextResponse), a [dropdown](../../typedoc/interfaces/DropdownResponse), and a [Likert scale](../../typedoc/interfaces/LikertResponse/); see [Forms](../designing-studies/responses/forms.md) for all response types. The questions are split across two pages, `first-question-set` and `second-question-set`, which the sequence shows in order after the introduction.

## Registering the Study

The last step is to tell reVISit where to find your study. In `public/global.json`, add your study to the `configs` object and its ID to the `configsList` array:

```json title="public/global.json"
{
  "$schema": "https://raw.githubusercontent.com/revisit-studies/study/v3.1.0/src/parser/GlobalConfigSchema.json",
  "configsList": ["basic-questionnaire-study"],
  "configs": {
    "basic-questionnaire-study": {
      "path": "basic-questionnaire-study/config.json"
    }
  }
}
```

If `configsList` already contains other studies, keep them and add yours at the start so it appears first. Studies without a section appear in the **Studies** section of the landing page; to add an introduction or arrange studies into sections and groups, see [Configuring the Landing Page](../data-and-deployment/landing-page.md).

:::info
Study IDs in `global.json` can include dots, spaces, and other special characters, but reVISit cleans them for URLs by replacing dots (`.`), spaces, and slashes (`/`) with underscores (`_`). (e.g. `example.revisit/study` becomes `example_revisit_study`)
:::

## Running the Server

Start the server with `yarn serve`, as described in [Installation](./installation.md). Your study appears under **Studies** at [http://localhost:8080/](http://localhost:8080/), or you can open it directly at [http://localhost:8080/basic-questionnaire-study](http://localhost:8080/basic-questionnaire-study).

You should now see your study and be able to click through it. Each time you take it, reVISit records your answers in your browser. Continue with [Collecting Data Locally](./collecting-data.md) to see and download that data.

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
        {name: "Short Text Response", url: "../../typedoc/interfaces/ShortTextResponse/"},
        {name: "Dropdown Response", url: "../../typedoc/interfaces/DropdownResponse/"},
        {name: "Likert Response", url: "../../typedoc/interfaces/LikertResponse/"}
    ]}
/>
