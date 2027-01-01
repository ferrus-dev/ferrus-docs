---
title: Models and settings
slug: /app/settings
description: Connect model providers to the Ferrus desktop app, and set checks, limits, MCP servers, and skills.
---

# Models and settings

The settings belong to a project. Another project has its own.

## Providers

A project can have several providers, also of the same kind.

| Kind | What it needs |
|---|---|
| Model server | An address, and a key if the server asks for one. Any OpenAI-compatible server, such as LM Studio |
| Anthropic | An API key. A Claude subscription cannot be used |
| OpenAI | An API key. A ChatGPT subscription cannot be used |
| GitHub Copilot | A GitHub account with a Copilot subscription |

:::caution[GitHub Copilot]
GitHub supports the use of a subscription in tools that it has an agreement with, and Ferrus is not one of them. GitHub
may refuse it, or restrict an account that uses it. That risk is yours.
:::

If you have Copilot from a company, it may have to [allow Copilot
CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/administer-copilot-cli-for-your-enterprise) first. If the
address that the provider shows contains `individual`, you signed in with a personal account: sign in on github.com with
the one of the company, and connect Copilot again.

Addresses and keys are stored encrypted on your computer. The key for them is in the Keychain on macOS, in the keyring of
your desktop on Linux, and in the Credential Manager on Windows. Without a keyring, it is in a file that only you can read.

## Models

- The **Executor** works on tasks and answers in chats.
- The **Supervisor** writes specifications and tasks with you, reviews, and answers questions of the Executor. It uses the
  model of the Executor until you choose another one, which can be from another provider.

A change is for what starts afterwards. In a live conversation, you can change the model under the input.

:::tip[For a provider that costs money, set a limit]
A session has no limit of time, tokens, or requests unless you set one. Every request sends the history again, so long
sessions use many tokens. A task that reaches a limit fails, and can be started again.
:::

## Checks

The commands that every task must pass. They are the `[checks]` table of
[`ferrus.toml`](/docs/configuration), so the app and the terminal use the same ones. They run on your computer: read a
suggested command before you save it.

## Tasks

How many tasks Nano works on at the same time. This is `limits.max_parallel_tasks` of `ferrus.toml`.

## MCP servers

Connect servers over HTTP, or as a program on your computer. "Check" lists the tools of a server, and you choose which of
them Nano may use. A server that asks you to sign in cannot be added yet.

## Skills

The skills in `.agents/skills` of the repository. You can install one from an HTTPS address with a `SKILL.md` or a ZIP
archive. The app shows what is in it first, and leaves out scripts and binary files.

## More

The [guide in the repository](https://github.com/ferrus-dev/ferrus/blob/main/docs/desktop.md) describes every page of the
app in detail, and how to build it from source.
