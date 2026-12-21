# Functions

Build a study by passing Python objects from one function to the next. The example below creates a single practice question. Run the blocks in order after [installing reVISitPy](../revisitpy/installation.md).

### `response(**kwargs) -> Response`

Give each response a unique ID within its task. Use that ID in `rvt.answer()` to specify the [correct answer](../typedoc/interfaces/Answer.md).

```python
import revisitpy as rvt

question = rvt.response(id="total", type="numerical", prompt="What is 2 + 2?", required=True)
```

### `component(component_name__, base__, **kwargs) -> Component`

Use `component_name__` as the component’s key in the reVISit Spec. To reuse an existing component, pass it as `base__` and supply the fields you want to change.

```python
practice = rvt.component(
    component_name__="practice",
    type="questionnaire",
    response=[question],
    correctAnswer=[rvt.answer(id="total", answer=4)],
)
```

### `sequence(**kwargs) -> ComponentBlock`

Pass the components in presentation order for a fixed sequence. You can also [nest blocks and generate trials](./classes.md#componentblock).

```python
sequence = rvt.sequence(order="fixed", components=[practice])
```

### `studyMetadata(**kwargs) -> StudyMetadata`

[Study metadata](../typedoc/interfaces/StudyMetadata.md) identifies the study on its card and distinguishes versions during analysis.

```python
metadata = rvt.studyMetadata(
    title="Practice study", version="pilot", date="2026-12-01",
    authors=["Sam Lee"], organizations=["Example Lab"],
    description="Check a numerical response.",
)
```

### `uiConfig(**kwargs) -> UIConfig`

Set the [interface defaults](../typedoc/interfaces/UIConfig.md) for the whole study.

```python
ui = rvt.uiConfig(
    contactEmail="sam@example.org", logoPath="revisitAssets/revisitLogoSquare.svg",
    withProgressBar=True, withSidebar=False,
)
```

### `studyConfig(studyMetadata, uiConfig, sequence, schema, components) -> StudyConfig`

The [study configuration](../typedoc/interfaces/StudyConfig.md) includes components from the sequence automatically. Use the optional `components` list for additional components. Match the schema to the version of reVISit you deploy.

```python
study = rvt.studyConfig(
    schema="https://raw.githubusercontent.com/revisit-studies/study/v3.1.0/src/parser/StudyConfigSchema.json",
    studyMetadata=metadata, uiConfig=ui, sequence=sequence,
)
print(study)
```

Older notebooks may use the [v2.0.0-rc5 schema](https://raw.githubusercontent.com/revisit-studies/study/v2.0.0-rc5/src/parser/StudyConfigSchema.json). Check the schema before reusing those examples.

### `widget(study, revisitPath, server, pathToLib)`

To preview this study in Jupyter, save your logo as `revisitAssets/revisitLogoSquare.svg` relative to the notebook or update `logoPath` before creating the study. [Start the server](../revisitpy/overview.md#using-revisitpy-server), then run `rvt.widget(study, server=True)` in a cell.

### `data(file_path)`

Use a CSV with a header row, for example `trials.csv` in your working directory.

```csv
id,value
1,0.3
2,0.1
```

`data()` reads the rows. `from_data()` creates a trial for each row and attaches its values as metadata. Use [`component()`](./classes.md#componentblock) to turn the rows into study tasks.

```python
rows = rvt.data("trials.csv")
trials = rvt.sequence(order="fixed").from_data(rows)
print(trials)
```
