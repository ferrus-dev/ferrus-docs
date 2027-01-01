---
title: Specifications and tasks
slug: /app/specs-and-tasks
description: Write a specification with Nano, start its milestones, and let the queue work on them.
---

import AppWindow from '@site/src/components/AppWindow';

# Specifications and tasks

A specification says what to build, divided into milestones. A task is a piece of work that Nano does in one go, for a
milestone or by itself.

## Write a specification

"Write with Nano" starts a conversation. Nano reads the project, asks what is unclear, and proposes a draft. It cannot
edit files or run commands there.

<AppWindow
  name="plan"
  width={1800}
  height={1240}
  sizes="(max-width: 996px) 92vw, 800px"
  alt="A draft of a specification with requirements and milestones, and a button to save it."
/>

- To change the draft, write what should be different.
- Nothing is written until you press "Save specification". It then becomes a Markdown file in the directory for
  specifications, by default `docs/specs`.
- "Write by hand" opens an editor with an outline instead, and checks what tasks need: a title, and milestones with
  an ID each.

[Specifications and milestones](/docs/spec-and-milestones) describes the format, which the terminal uses too.

## Start the milestones

A milestone can start when those it depends on are done. "Start" takes one, and "Start all" takes every milestone that
is ready. Nano proposes a task for each. Nothing is queued until you approve it, and a message asks for another text.

## The queue

While the queue is on, Nano works on the tasks. The queue is off each time you open a project.

<AppWindow
  name="tasks"
  width={1800}
  height={1166}
  sizes="(max-width: 996px) 92vw, 800px"
  alt="The queue is running. Two milestones are done, two are executing, and one waits for them."
/>

1. Each task gets a Git worktree of its own. It begins with your files as they are then, those you have not committed
   included.
2. Nano does the work there, runs your checks, and submits.
3. Ferrus merges the changes into your files and runs the checks again. If they fail, or if the changes conflict with
   yours, your files stay as they were and the task goes back to Nano with the report.

Nano works on one task at a time. To let it work on several, change the number under **Tasks** in the settings. This is
only faster if your model server can answer several requests at once.

A question from Nano appears above the queue. Nobody reviews a single task: the checks decide, and you can look at the
changes of each one. After the last milestone, you can have the
[whole specification reviewed](/docs/app/review#review-a-whole-specification).

## When a task fails

The page of the task says why. "Start again" lets Nano go on from the files it left. If the cause is a limit or a model
server that does not answer, correct that first.

If Ferrus cannot start a task, for example because Git cannot read a file, it tries three times while other tasks go on.
Then the task fails with what Git said, and you can start it again.

"Run checks" on the page of a specification runs the checks in your own files. If they do not pass, "Fix" gives the
report to Nano as a task.

## Chats

A chat is for work without a plan. In a chat, Nano reads and edits your files directly, not in a worktree. A project has
one live chat, and ended ones stay readable. You can change the model under the input, also while Nano works.
