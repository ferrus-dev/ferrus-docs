---
title: Files and Git
slug: /app/files-and-git
description: Edit files with help from language servers, and commit, push, and use worktrees in the Ferrus desktop app.
---

# Files and Git

## Files

**Files** shows the files of the project that Git does not ignore, and opens them in an editor. When a task has changed the
project, an open file is read again, but never over text that you have not saved.

You can comment on lines here too, in several files, and send the comments together, as in a
[review](/docs/app/review#comment-on-lines).

### Errors, definitions, and completions

These come from a language server. Ferrus knows `rust-analyzer`, `gopls`, `typescript-language-server`, and
`basedpyright`, and you can add others. Ferrus does not install them, but the settings show
the command. Each one is off until you turn it on for the project, because a language server can run code of the project.

| Action | macOS | Linux and Windows |
|---|---|---|
| Go to the definition | F12, or Cmd and a click | F12, or Ctrl and a click |
| Find all uses | Shift+F12 | Shift+F12 |
| Suggest names | Ctrl+Space | Ctrl+Space |
| Search in the file | Cmd+F | Ctrl+F |
| Save | Cmd+S | Ctrl+S |

### Suggestions from a model

A model can write ahead of you, in gray at the cursor. Tab takes the suggestion, and Esc hides it. This is off until you
choose a model for it. A small model for code on your own server, such as Qwen2.5-Coder with 1.5 or 3 billion parameters,
is fast enough. Nothing is sent from files that Git ignores.

## Git

**Git** shows the commits of the current branch and what each one changed.

- **Commit** takes the files you choose. "Suggest" writes the message in the style of your last commits. Of files that
  hold secrets, such as `.env`, the model gets only the names.
- **Fetch**, **Pull**, and **Push** ask the server only when you press them. A pull only moves your branch forward and never
  merges, and a push never forces.
- **Branches** creates a branch or switches to another one.
- **Worktrees** checks out another branch in another folder, which you can open as a project of its own.

Git uses the sign-in it already has, and Ferrus never asks for a password. If something could lose work, such as a switch
over files that you have not committed, nothing changes and the app says why.

While Ferrus copies your files for a new task, a commit, a pull, or a switch waits for it, for a minute at most. "Stop"
ends the wait. While Ferrus merges a finished task or runs the checks in your files, the app asks you to try again when
that is done.

## Usage

The page of a task and the page of a specification show what Nano used: tokens, the share from the cache, requests, and
time. "Where it went..." divides the tokens by what they were spent on.
