# How Does It Work?

To create a study with reVISit, you have to create **components** that contain the content of your study, and you have to create the **study configuration (the reVISit Spec)** that controls when and how these components are shown to participants. This page introduces both at a high level.

## Components

Components are where study-specific content goes. ReVISit supports many types of components:

- **[Markdown Files](../../typedoc/interfaces/MarkdownComponent)** contain formatted text, including links, images, embedded videos, etc. They are useful for introductions, consent forms, help pages, etc.
- **[Images](../../typedoc/interfaces/ImageComponent)** and **[Videos](../../typedoc/interfaces/VideoComponent)** can be used as stimuli directly.
- **[Web Pages](../../typedoc/interfaces/WebsiteComponent)** can be used to create custom stimuli, including interactive stimuli developed with JavaScript.
- **[React Components](../../typedoc/interfaces/ReactComponent)** can be used for sophisticated interactive stimuli. Compared to web pages, React components simplify the communication between reVISit and the stimulus.
- **[Vega and Vega-lite Components](../../typedoc/type-aliases/VegaComponent)** can be used to create declarative visualization stimuli. Vega components integrate with reVISit's provenance system and track user interactions with the visualization.
- **[Forms](../designing-studies/responses/forms.md)** (questionnaire components) can be used to elicit structured responses from participants.

All of these can be (and commonly are) paired with **responses**: form elements that capture participants' answers. A form is a component that contains only responses.

Most components load their content (text, code, or an image) from a file or URL. Forms are specified entirely in the spec.

## The reVISit Spec

The [reVISit Spec](../../typedoc/interfaces/StudyConfig) enables you to define the details of your experiment as a configuration file. This configuration file can be written in either **JSON** or **YAML** format—both are fully supported and work identically.

:::info
JSON is recommended for most users because it provides schema validation support in IDEs like VSCode, giving you autocomplete and error detection. YAML is an alternative that offers cleaner syntax and comment support but has limited IDE validation.
:::

Every reVISit Spec has four required top-level sections:

- **Study Metadata** — the name, authors, and description of the study
- **UI Config** — the appearance and behavior of the reVISit interface
- **Components** — the content of the study
- **Sequence** — the order and selection of components participants see

Optional sections add reuse and more complex study designs:

- **Base Components** — templates that other components [inherit from](#base-components-and-inheritance)
- **Imported Libraries** — ready-made [components and sequences](../designing-studies/components/libraries.md), such as standard questionnaires
- **Factors** and **Between Subjects** — the [variables of your experiment](../designing-studies/sequences/factors.md), used to generate trials and assign conditions
- **Global Variables** — [values shared across components](../designing-studies/sequences/global-variables.md), for example to control the flow of the study
- **Study Rules** — [restrictions](../designing-studies/appearance/device-restrictions.md) on which browsers, devices, inputs, and screen sizes participants can use

The sections below introduce the required sections and base components. For every field, see the [StudyConfig reference](../../typedoc/interfaces/StudyConfig).

### Study Metadata

The study metadata defines the study's title, authors, description, and version. The title, description, and optional thumbnail appear on the study's card on the [landing page](../data-and-deployment/landing-page.md). The other fields are hidden from participants but saved with their data, so you can see which version of the study each participant took.

### UI Configuration

The UI configuration controls how the reVISit interface looks and behaves, such as the study logo or whether to show a sidebar.

### Specifying Components in the Spec

Components are the building blocks for each study. Each component extends the [BaseIndividualComponent](../../typedoc/interfaces/BaseIndividualComponent) interface. To add a component to your study (which can be thought of as a “page” of your study), you add a JSON object representing that component to the `components` object using a freely choosable key. The `type` key in that JSON object controls which type of component you are referring to.

#### Collecting Responses

Each component has a list of responses which represents a set of questions to ask the participant on that component. The study designer can define where the question should be displayed in the UI, the instruction for the response, and the type of response input (e.g., a [numerical response](../../typedoc/interfaces/NumericalResponse), a [dropdown](../../typedoc/interfaces/DropdownResponse), a [slider](../../typedoc/interfaces/SliderResponse), etc.). Each response interface extends the [BaseResponse](../../typedoc/interfaces/BaseResponse) interface.

The below example illustrates a simple consent component that is based on a Markdown file and has a response that asks for a signature, nested inside the `components` block:

```json title="public/example-brush-interactions/config.json"
"components":{
    "consent": {
        "type": "markdown",
        "path": "example-brush-interactions/assets/consent.md",
        "nextButtonText": "Agree",
        "response": [
            {
                "id": "signature",
                "prompt": "Your signature",
                "required": true,
                "location": "belowStimulus",
                "type": "shortText",
                "placeholder": "Please provide your signature"
            }
        ]
    }
}
```

### Base Components and Inheritance

[Base Components](../../typedoc/type-aliases/BaseComponents/) let components inherit from each other, which is useful to parameterize a component. For example:

- You might have a stimulus, such as an image, about which you want to ask multiple different questions on separate pages.
- You might have a generic implementation of a stimulus, such as a bar chart, and you want to pass in data to change how the stimulus appears.

In both cases, you define the stimulus and shared responses once as a base component, then write short components that inherit from it and add what differs. For an example, see the [HTML component documentation](../designing-studies/components/html.md), which uses a base component to pass different data to the same stimulus.

### Sequence

The sequence object of the reVISit Spec defines (a) the order participants see your components and (b) determines which components they see. ReVISit supports sophisticated ordering strategies, interruptions and skip logic. Specifically, reVISit supports:

- **Ordering Strategies:**
    - **Fixed** order: participants see the components in the order they are listed.
    - **Random** order: the order of the components is randomized.
    - **[Latin square](https://en.wikipedia.org/wiki/Latin_square)** order: across participants, each component appears at each position equally often.
- **[Sampling](../designing-studies/sequences/study-sequences.md#showing-a-subset-of-all-trials):** `numSamples` draws a given number of items from a block, with any ordering strategy.
- **[Factors](../designing-studies/sequences/factors.md)** generate blocks from the variables of your experiment, for example crossing visualization type × dataset × task, instead of listing every trial by hand. Factors can vary within subjects (each participant sees every level) or between subjects (each participant is assigned one level).
- **[Dynamic Blocks](../designing-studies/sequences/dynamic-blocks.md)** choose the next component while the study runs, based on earlier answers, for example to show an easier task after a wrong answer.
- **[Interruptions](../designing-studies/sequences/study-sequences.md#attention-checks-and-breaks)** insert breaks and attention checks into a block.
- **[Skips](../designing-studies/sequences/study-sequences.md#skip-logic)** jump ahead in the sequence based on a response or on the answers in a block.
- **[Study Conditions](../designing-studies/sequences/url-conditions.md)** select a version of your study through URL parameters, for example for separate recruitment links. To assign participants to conditions automatically, use [between-subject factors](../designing-studies/sequences/factors.md#between-subject-factors).

All of these can be applied on arbitrarily nested “blocks”: an entry in the `components` list can either be the name of a component or another component block. For example, the overall structure of a study can be linear (introduction, consent, tutorial, trials, survey), while the trials within it appear in random order.

```json title="public/example-brush-interactions/config.json"
"sequence": {
    "order": "fixed",
    "components": [
        "introduction",
        "consent",
        "tutorial",
        {
            "order": "random",
            "components": [
                "paintBrush_q1",
                "rectangleBrush_q1",
                "axisBrush_q1",
                "sliderBrush_q1"
            ]
        },
        "post-study-survey",
        "survey"
    ]
}
```

## Stored Data

When participants interact with your study, reVISit automatically collects and stores data about their participation. This data is structured as [ParticipantData](../../typedoc/interfaces/ParticipantData) objects, which contain all information about each participant's session.

### Participant Data

Each participant's data includes:

- **Participant Information**: A unique identifier for each participant and metadata (browser type, screen size, language, and IP address)
- **reVISit Spec**: Which version of your reVISit Spec the participant received
- **Sequence**: The order in which components were shown to the participant
- **Responses**: All answers provided by the participant across all components
- **Recordings**: Optional [audio](../designing-studies/recording/recording-audio.md) and [screen and webcam](../designing-studies/recording/record-screen.md) recordings, if your study records them

### Stored Answer

For each component a participant interacts with, reVISit stores a [StoredAnswer](../../typedoc/interfaces/StoredAnswer) object that includes:

- **Responses**: The responses the participant provided
- **Interaction Data**: Timing information (start and end times) and a log of interactions including mouse movements, keyboard input, scrolling, and visibility events
- **Provenance Graphs**: A graph structure that tracks the sequence of meaningful state changes in the component

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    referenceLinks={[
        {name: "StudyConfig", url: "../../typedoc/interfaces/StudyConfig"},
        {name: "StudyMetadata", url: "../../typedoc/interfaces/StudyMetadata/"},
        {name: "UIConfig", url: "../../typedoc/interfaces/UIConfig"},
        {name: "BaseIndividualComponent", url: "../../typedoc/interfaces/BaseIndividualComponent/"},
        {name: "BaseResponse", url: "../../typedoc/interfaces/BaseResponse/"},
        {name: "BaseComponents", url: "../../typedoc/type-aliases/BaseComponents/"},
        {name: "Sequence", url: "../../typedoc/interfaces/ComponentBlock/"},
        {name: "ParticipantData", url: "../../typedoc/interfaces/ParticipantData/"},
        {name: "StoredAnswer", url: "../../typedoc/interfaces/StoredAnswer/"}
    ]}
/>
