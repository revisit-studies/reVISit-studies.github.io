# Simple HTML Study

Build the [HTML input example from reVISit 3.0](https://github.com/revisit-studies/study/blob/v3.0.0/public/demo-html-input/config.json) in Python. Start with the study metadata and interface settings.

```python
import revisitpy as rvt

study_metadata = rvt.studyMetadata(
    title='Passing Data From reVISit to HTML and back',
    version='pilot',
    authors=[
        'The reVISit Team',
        'reVISitPy'
    ],
    date='2025-01-20',
    description="A demo of how to pass visualization data from reVISit to HTML and send user answers from HTML back to the reVISit.",
    organizations=[
        "University of Utah",
        "WPI"
    ]
)

ui_config = rvt.uiConfig(
    contactEmail="contact@revisit.dev",
    helpTextPath="./assets/help.md",
    logoPath="./assets/revisitLogoSquare.svg",
    withProgressBar=True,
    autoDownloadStudy=False,
    autoDownloadTime=5000,
    withSidebar=False
)
```

## Creating Response and Base Components

Next we'll create the response and the base component that we will be using. Note that in the reVISitPy package, the base components work in a slightly different way. Instead of directly adjusting the `"baseComponent"` top level key in the configuration file, the inheritance is handled directly in the library. So, when you inspect a component that has a base, the component will already have all the appropriate properties from the base. Similar to the config, however, a base component in `revisitpy` is defined in the same exact way as a regular component.

```python
response_one = rvt.response(
    id='barChart',
    prompt='Your selected answer:',
    location='belowStimulus',
    type='reactive',
    required=True
)

correct_answer = rvt.answer(
    id='barChart',
    answer='A'
)
base_component = rvt.component(
    component_name__='bar-chart',
    type='website',
    response=[response_one],
    path="./assets/bar-chart-interaction.html",
    instructionLocation='aboveStimulus',
    correctAnswer=[correct_answer],
)
```

# Generating the regular components

Since we have the base components set up, we can create our two other components which both inherit these bases.

```python
# No need to define the response in this component since it will automatically be initialized as empty.
introduction = rvt.component(
    component_name__='introduction',
    type='markdown',
    path='./assets/introduction.md' # <--- Relative path to asset from this notebook
)

comp_one = rvt.component(
    base__=base_component,
    component_name__='bar-chart-1',
    description="A trial for the user to click the largest bar",
    instruction='Click on the largest bar',
    parameters={
        "barData": [
            0.32,
            0.01,
            1.2,
            1.3,
            0.82,
            0.4,
            0.3
        ]
    }
)

comp_two = rvt.component(
    base__=base_component,
    component_name__='bar-chart-2',
    description="A trial for the user to click the smallest bar",
    instruction='Click on the smallest bar',
    parameters={
        "barData": [
            1.2,
            1.2,
            1.2,
            1.3,
            0.82,
            0.4,
            0.3
        ]
    }
)
```

## Generate The Sequence and Final Config

Now that all the individual pieces are created, we'll create the sequence and then the final configuration file.

```python
sequence = rvt.sequence(
    order='fixed',
    components=[
        introduction,
        comp_one,
        comp_two
    ]
)

# Adding 'components' directly is not necessary since they are already defined in the original sequence.
study = rvt.studyConfig(
    schema='https://raw.githubusercontent.com/revisit-studies/study/v2.0.0/src/parser/StudyConfigSchema.json',
    uiConfig=ui_config,
    studyMetadata=study_metadata,
    sequence=sequence
)

print(study)
```
**Output:**
```output
{
    "$schema": "https://raw.githubusercontent.com/revisit-studies/study/v2.0.0/src/parser/StudyConfigSchema.json",
    "components": {
        "introduction": {
            "path": "./assets/introduction.md",
            "response": [],
            "type": "markdown"
        },
        "bar-chart-1": {
            "correctAnswer": [
                {
                    "answer": "A",
                    "id": "barChart"
                }
            ],
            "description": "A trial for the user to click the largest bar",
            "instruction": "Click on the largest bar",
            "instructionLocation": "aboveStimulus",
            "parameters": {
                "barData": [
                    0.32,
                    0.01,
                    1.2,
                    1.3,
                    0.82,
                    0.4,
                    0.3
                ]
            },
            "path": "./assets/bar-chart-interaction.html",
            "response": [
                {
                    "id": "barChart",
                    "location": "belowStimulus",
                    "prompt": "Your selected answer:",
                    "required": true,
                    "type": "reactive"
                }
            ],
            "type": "website"
        },
        "bar-chart-2": {
            "correctAnswer": [
                {
                    "answer": "A",
                    "id": "barChart"
                }
            ],
            "description": "A trial for the user to click the smallest bar",
            "instruction": "Click on the smallest bar",
            "instructionLocation": "aboveStimulus",
            "parameters": {
                "barData": [
                    1.2,
                    1.2,
                    1.2,
                    1.3,
                    0.82,
                    0.4,
                    0.3
                ]
            },
            "path": "./assets/bar-chart-interaction.html",
            "response": [
                {
                    "id": "barChart",
                    "location": "belowStimulus",
                    "prompt": "Your selected answer:",
                    "required": true,
                    "type": "reactive"
                }
            ],
            "type": "website"
        }
    },
    "sequence": {
        "components": [
            "introduction",
            "bar-chart-1",
            "bar-chart-2"
        ],
        "order": "fixed"
    },
    "studyMetadata": {
        "authors": [
            "The reVISit Team",
            "reVISitPy"
        ],
        "date": "2025-01-20",
        "description": "A demo of how to pass visualization data from reVISit to HTML and send user answers from HTML back to the reVISit.",
        "organizations": [
            "University of Utah",
            "WPI"
        ],
        "title": "Passing Data From reVISit to HTML and back",
        "version": "pilot"
    },
    "uiConfig": {
        "autoDownloadStudy": false,
        "autoDownloadTime": 5000.0,
        "contactEmail": "contact@revisit.dev",
        "helpTextPath": "./assets/help.md",
        "logoPath": "./assets/revisitLogoSquare.svg",
        "withProgressBar": true,
        "withSidebar": false
    }
}
```
# Visualizing the Study

Now that we have the study completed, let's use the widget to visualize this. We'll start by using the `revisitpy-server` package to run a local copy of the reVISit repo.

## Running the Server

Simply import the `revisitpy-server` package and call `rs.serve()`. We set the return value of `rs.serve()` to `process` so that we can terminate the process afterwards if desired.

```python
import revisitpy_server as rs

process = rs.serve()
```
**Output:**
```output
Server is running in the background at http://localhost:8080
```
## Launching The Widget

Launching the widget is also straightforward -- especially when using the `revisitpy_server` package.

```python
w = rvt.widget(study, server=True)
w
```

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    codeLinks={[
        {name: "HTML Input Code (3.0)", url: "https://github.com/revisit-studies/study/blob/v3.0.0/public/demo-html-input/config.json"},
        {name: "HTML Demo (3.1)", url: "https://github.com/revisit-studies/study/blob/main/public/demo-html/config.json"},
        {name: "Simple HTML Code", url: "https://github.com/revisit-studies/revisitpy-examples/tree/main/example_simple_html"}
    ]}
    referenceLinks={[
        {name: "reVISitPy Classes", url: "https://revisit.dev/docs/revisitpy-reference/classes/"},
        {name: "reVISitPy Functions", url: "https://revisit.dev/docs/revisitpy-reference/functions/"}
    ]}
/>
