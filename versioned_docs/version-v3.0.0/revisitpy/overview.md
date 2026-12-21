# Overview

Use [factory functions](../revisitpy-reference/functions.md) to create the objects in a reVISit Spec. For example, `sequence()` creates a [ComponentBlock](../revisitpy-reference/classes.md#componentblock). To reuse a component, pass it to `component()` as `base__`. The resulting JSON contains the inherited fields.

## Using The Widget

In a Jupyter notebook, preview a study with either a local copy of reVISit or the `revisitpy-server` package. You can create and save a study without running a server.

### Use with a Local reVISit Repository

Run `yarn serve` in the study repository, then give the widget the absolute path to that repository.

```python
import revisitpy as rvt

w = rvt.widget(my_study, revisitPath='/path/to/study')

# View the widget in a Jupyter notebook by running 'w'
w
```

### Using reVISitPy Server

Start the server once per notebook session. Replace `my_study` with the object returned by `studyConfig()`.

```python
import revisitpy as rvt
import revisitpy_server as rs

process = rs.serve()
w = rvt.widget(my_study, server=True)

# View the widget in a Jupyter notebook by running 'w'
w
```

If you installed the `revisitpy-server` package in a different environment than the `revisitpy` package, you'll instead need to specify the path to that library.

```python
import revisitpy as rvt

w = rvt.widget(my_study, server=True, pathToLib='/absolute/path/to/revisitpy_server')

# View the widget in a Jupyter notebook by running 'w'
w
```

## Widget And Study Assets

The widget function passes the study configuration file as an iframe to the widget displayed in the Jupyter notebook. The assets, however, are directly copied to the repository (or `revisitpy-server` package). Thus, all the paths you specify in your study should be absolute paths to the assets or relative to your current working directory. The widget handles where they should be moved to.

:::warning
Since the `revisitpy-server` package uses an already built version of the reVISit application, `react-component` assets will not be copied over to the package directory. All other assets will work as expected. If your study heavily relies on react components as study assets, we suggest using a local copy of reVISit instead of the `revisitpy-server`, or use placeholder components until you're ready to deploy your study.
:::

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    codeLinks={[
        {name: "reVISitPy Examples", url: "https://github.com/revisit-studies/revisitpy-examples"}
    ]}
    referenceLinks={[
        {name: "reVISitPy Installation", url: "../installation"},
        {name: "reVISitPy Examples", url: "../examples"}
    ]}
/>
