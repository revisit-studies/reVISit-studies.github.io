# Help Text

Help text gives Participants reference material they can open during a study, such as task instructions or a key for a visualization. Write it in a markdown file and set `helpTextPath` in `uiConfig` to show a **Help** button on components that display the study header:

```json title="public/study-name/config.json"
"uiConfig": {
  "helpTextPath": "study-name/assets/help.md"
}
```

Selecting **Help** opens the markdown file in a dialog over the current component. Like other asset paths, `helpTextPath` is relative to the `public` folder.

To show different help on one component, set `helpTextPath` on that component. It replaces the `uiConfig` help text on that component only. Components without their own `helpTextPath` keep using the `uiConfig` file. The **Help** button requires a help path and a visible study header (`showTitleBar`).

```json title="public/study-name/config.json"
"components": {
  "scatterplot-task": {
    "type": "markdown",
    "path": "study-name/assets/scatterplot-task.md",
    "helpTextPath": "study-name/assets/help-scatterplot.md",
    "response": []
  }
}
```

Both the path and the markdown file support [templating](./templating.md), so a component with a `vis` parameter can load `"helpTextPath": "study-name/assets/help-{{vis}}.md"`. See [Factors](../sequences/factors.md) for an example that shows different help for each condition.

During [training](../responses/answers-trainings.md), the retry message can include a link to review the help text. Custom `feedback` on the answer suppresses the link. Set a help path on the component or in `uiConfig` so the link can open the help file. ReVISit saves the number of clicks on the **Help** button and the retry link as `helpButtonClickedCount` in the component's saved answer.

The retry link appears only when a help path is configured.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
  referenceLinks={[
    {name: "UIConfig", url: "../../../typedoc/interfaces/UIConfig/"},
    {name: "BaseIndividualComponent", url: "../../../typedoc/interfaces/BaseIndividualComponent/"}
  ]}
/>
