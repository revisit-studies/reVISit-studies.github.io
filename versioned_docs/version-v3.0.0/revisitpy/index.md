# ReVISitPy Python Package

Use reVISitPy to build a reVISit Spec in Python. For example, attach a short text response to a questionnaire and print the resulting JSON.

```python
import revisitpy as rvt

response_one = rvt.response(
    id='response_one',
    type='shortText',
    prompt='What did you notice?'
)

component_one = rvt.component(
    component_name__='component_one',
    type='questionnaire',
    response=[response_one]
)

print(component_one)
```

```json
{
    "response": [
        {
            "id": "response_one",
            "prompt": "What did you notice?",
            "type": "shortText"
        }
    ],
    "type": "questionnaire"
}
```

See [Functions](../revisitpy-reference/functions.md) for a complete study you can build from these parts.

## Closed Feedback Loop

In a Jupyter notebook, use the [widget](./overview.md#using-the-widget) to try the study, inspect responses in **Analysis**, and bring the test data back into Python. You can also generate a reVISit Spec in a regular Python script.

![reVISitPy widget component](img/intro-widget.png)

## Advanced Sequence Creation

Use `from_data()` to generate trials from CSV rows or `permute()` to combine factor levels. See the [sequence examples](../revisitpy-reference/classes.md#componentblock).

## Usage

[Install reVISitPy](./installation.md) in your Python environment or try the [example notebooks](./examples/index.md). To run the notebooks locally, install [uv](https://docs.astral.sh/uv/) and run these commands.

```bash
git clone https://github.com/revisit-studies/revisitpy-examples.git
cd revisitpy-examples
uv sync
uv run jupyter lab
```

Choose the kernel from the repository’s `.venv` directory.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    codeLinks={[
        {name: "reVISitPy Examples", url: "https://github.com/revisit-studies/revisitpy-examples"}
    ]}
    referenceLinks={[
        {name: "reVISitPy Installation", url: "./installation"},
        {name: "reVISitPy Examples", url: "./examples"}
    ]}
/>