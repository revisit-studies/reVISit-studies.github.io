---
description: Design reVISit studies with forms, HTML, React, Vega, image, and video stimuli, sequences, factors, provenance tracking, screen recording, and libraries.
---

# Designing Studies

You design a reVISit study in its Study Config, a JSON or YAML file that describes what participants see, how they respond, and in which order. This section explains each part of the Study Config. If you are new to reVISit, start with [How Does It Work?](../getting-started/how-does-it-work.md) for an overview and the [Tutorial](../tutorial/tutorial.md) for a hands-on walkthrough.

The pages are grouped by the part of the study they cover:

- **[Study Components](./components/markdown.md)** are the pages of your study: text written in Markdown, images and videos, websites, React components, and Vega charts. Templating lets one component show different content in each trial, and libraries provide ready-made components such as validated questionnaires.
- **[Responses and Forms](./responses/forms.md)** collect answers from participants, from text fields and sliders to custom form elements. You can also define correct answers to train participants and give them feedback.
- **[Sequences and Study Design](./sequences/index.md)** control which components participants see and in which order: fixed, random, or counterbalanced orders, between- and within-subject factors, adaptive designs, and conditions set by the study URL.
- **[Recording Participant Behavior](./recording/provenance-tracking.md)** captures more than answers: interactions with a stimulus, audio for think-aloud studies, and screen and webcam video.
- **[Appearance and Requirements](./appearance/applying-style.md)** change how your study looks and restrict which devices, browsers, and screen sizes participants can use.
- **[Testing and Debugging](./testing/parser-errors.md)** help you find errors in your Study Config, navigate your study while you build it, and export pages for sharing.

import DocCardList from '@theme/DocCardList';

<DocCardList />
