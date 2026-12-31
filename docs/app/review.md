---
title: Review changes
slug: /app/review
description: Read what a task changed, comment on lines, and let Nano make the corrections.
---

import AppWindow from '@site/src/components/AppWindow';

# Review changes

Open a task and click a file to see what it changed, in one column or side by side.

## Comment on lines

Click "+" beside a line to comment on it. To comment on several lines, drag over their numbers first. Comments are
saved, so you can go on later. When you are done, send all of them together:

- **Send to Nano** makes one task of your comments and turns the queue on. Nano does what they ask, or says why not.
- **Ask the Supervisor** starts a conversation about them instead. If you want something changed, it proposes a task for you
  to approve.

<AppWindow
  name="answer"
  width={1430}
  height={816}
  sizes="(max-width: 996px) 92vw, 715px"
  alt="A comment at a line of code. Nano agrees that the line is wrong, and says what it changed."
/>

The answer of Nano appears below your comment, with a button that opens the changes it made.

## Edit the file yourself

"Edit" opens the file as it is in your project now. "As submitted" always shows what the task handed over, and "As it is
now" compares your present files with those from before the task. If something else has changed a file since you
opened it, the app does not write over it.

## Review a whole specification

"Review" on the page of a specification lets the Supervisor read everything that its tasks changed, as one diff. It looks
for what no single task shows: parts that do not fit together, requirements that nobody met, bugs, and missing tests.

It proposes a report, comments on lines, and one task that corrects what it found. Nothing is saved or queued until you
approve it. A review is optional and costs one session. It is best when all milestones are done.

## Archive

When all milestones and tasks are done, "Archive" closes the specification. Nano sums up what was delivered, and you
approve the text. With [project memory](/docs/project-memory), later work can find it again.
