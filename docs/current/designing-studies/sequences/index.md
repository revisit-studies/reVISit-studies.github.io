# Sequences and Study Design

The sequence decides which components each participant sees and in which order. It turns a set of components into an experiment: it randomizes or counterbalances trials, assigns participants to conditions, and can change the path through the study based on their answers.

Every study has a sequence. The other pages in this section either generate parts of it or make it react to what happens during the study.

## Which Page Do You Need?

| If you want to… | Use |
| --- | --- |
| Show components in a fixed or random order, counterbalance them with a Latin square, show a subset of trials, add attention checks and breaks, or skip ahead based on answers | [Study Sequence](./study-sequences.md) |
| Combine conditions and stimuli into trials without listing each one by hand, or assign each participant to one condition of a between-subject design | [Factors](./factors.md) |
| Choose the next trial from previous answers, as in adaptive testing or a staircase procedure | [Dynamic Blocks](./dynamic-blocks.md) |
| Assign participants to a condition through the study link, for example with a separate link for each condition | [URL Conditions](./url-conditions.md), or [between-subject factor levels in the link](./factors.md#assigning-levels-with-study-links) |
| Keep values that change during the study, such as a remaining budget or a running score, and use them to show questions or choose blocks | [Global Variables](./global-variables.md) |

## How They Fit Together

- **[Study Sequence](./study-sequences.md)** is the basis for everything else. Small studies often need nothing more: you list components in blocks and choose an order for each block.
- **[Factors](./factors.md)** generate blocks of the sequence from the variables of your design. Within-subject factors become trials that each participant sees; between-subject factors assign each participant one level. Use them when listing every combination by hand would get long.
- **[Dynamic Blocks](./dynamic-blocks.md)** are blocks whose content isn't fixed in advance. A function you write picks each next component while the participant takes the study.
- **[URL Conditions](./url-conditions.md)** select which blocks of the sequence run, based on the link a participant opens. They are useful when you control recruitment per condition yourself.
- **[Global Variables](./global-variables.md)** carry values from one trial to the next. Skip rules, conditional questions, and dynamic blocks can read them to change the path through the study.

For between-subject designs, [Stage Management](../../management/stage-management.md#controlling-recruitment) lets you monitor how many participants each condition has and limit recruitment per condition.

import DocCardList from '@theme/DocCardList';

<DocCardList />
