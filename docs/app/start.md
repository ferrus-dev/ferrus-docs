---
title: Desktop app
sidebar_label: Get started
slug: /app
description: Install the Ferrus desktop app, connect a model, and let the first task run.
---

import InstallTabs from '@site/src/components/InstallTabs';
import AppWindow from '@site/src/components/AppWindow';

# Desktop app

The Ferrus desktop app is a window over your projects. You write a specification in it, let agents work on the
milestones, and review the changes. The work is done by [Nano](/docs/nano), the agent inside Ferrus. To use Claude
Code, Codex, or another agent, take [Ferrus in the terminal](/docs/quickstart).

<AppWindow
  name="review"
  width={2480}
  height={1640}
  sizes="(max-width: 996px) 92vw, 800px"
  alt="The changes of a task, with a comment that Nano has answered and one that waits to be sent."
  whole
/>

:::caution[Experimental]
The app is an alpha version. Nano has no sandbox: its commands run with your permissions, and it does not ask before
each one. Use a project that is in Git.
:::

## 1. Install

<InstallTabs components={['app']} />

| System | What it needs | Where it goes |
|---|---|---|
| macOS | Apple Silicon, macOS 11 or newer | `/Applications/Ferrus.app`, or `~/Applications` |
| Linux | `x86_64` or `aarch64`, glibc 2.35 or newer, such as Ubuntu 22.04 or Debian 12 | `~/.local/share/ferrus-desktop`, with an entry in the menu of applications |
| Windows | `x86_64`, Windows 10 or newer | `%LOCALAPPDATA%\Programs\Ferrus`, with an entry in the Start menu |

- The app has a `ferrus` of its own. It needs no other installation and changes none.
- It [updates from its window](#updates).
- The installer verifies the checksum of the archive. If you download an archive with a browser instead, macOS blocks
  the app until you allow it in System Settings, and Windows may show a SmartScreen warning: the app is not notarized
  and has no certificate.
- On Linux, the installer names shared libraries that are missing. The
  [installation page](https://github.com/ferrus-dev/ferrus/blob/main/docs/installation.md#libraries-on-linux) lists the
  packages.

There is no release for a Mac with an Intel processor.

## 2. Add a project

"Add a project" takes a folder. If something is missing there, the app offers to set it up: `ferrus init`, and
`git init` where the folder is not in a Git repository. Tasks need Git, because each one works in its own worktree.

Opening a project only reads it. No model is asked for an answer until you send a message or turn on the queue.

## 3. Connect a model

Open **Settings** and add a provider: a model server such as LM Studio, Anthropic, OpenAI, or GitHub Copilot. Then choose
the model of the Executor, which writes the code. The Supervisor, which plans and reviews, uses the same model until
you give it another one. [Models and settings](/docs/app/settings) has the details.

## 4. Tell Ferrus how to test

In **Settings**, under **Checks**, enter the commands that must pass before the work of a task is accepted, such as
`cargo test` or `npm test`. "Suggest" lets the model propose them from the files of your project. Without checks, nothing
tests the work.

## 5. Start

- For something small, open **Tasks**, describe it, add it to the queue, and turn the queue on.
- For something larger, open **Specifications** and choose "Write with Nano".

[Specifications and tasks](/docs/app/specs-and-tasks) goes on from here.

## Updates

When there is a newer release, the sidebar offers it. "Update" downloads and checks it while you go on working. Then
Ferrus closes and opens again with the new version. If Nano is working, or you have text that is not saved or sent, it
asks first.

- Ferrus asks crates.io and GitHub for a new release when it starts, and every four hours.
- If the update fails, your version stays and the app says why.
- To update by hand, quit the app and run the command from [step 1](#1-install) again. Versions before 0.7.1 can only be
  updated this way.
- This changes only the app. If you also use Ferrus in the terminal, [install that again](/docs/quickstart#1-install)
  too.
