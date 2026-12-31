import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import AppWindow from '@site/src/components/AppWindow';
import FerrusLogo from '@site/src/components/FerrusLogo';
import InstallTabs from '@site/src/components/InstallTabs';
import IsoGrid from '@site/src/components/IsoGrid';
import Loop from '@site/src/components/Loop';

import styles from './index.module.css';

const DESCRIPTION =
  'Agents write the code. A state machine decides when it is done. Ferrus is an open source desktop app and terminal tool that plans, checks, merges, and reviews the work of AI coding agents in explicit steps.';

function Hero() {
  return (
    <header className={styles.hero}>
      <IsoGrid />
      <div className={styles.heroInner}>
        <div className={styles.logoHolder}>
          <FerrusLogo />
        </div>
        <Heading as="h1" className={styles.headline}>
          Deterministic orchestration of AI agents for real software work.
        </Heading>
        <p className={styles.subTagline}>
          <span className={styles.dim}>// </span>
          Agents write the code. A state machine decides when it&apos;s done.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/docs/app">
            Get started
          </Link>
          <Link
            className="button button--secondary button--lg"
            href="https://github.com/ferrus-dev/ferrus">
            GitHub →
          </Link>
        </div>
        <div className={styles.badgeRow}>
          <span className={styles.badge}>alpha · v0.7.0</span>
          <span className={styles.badge}>macOS · Linux · Windows</span>
          <span className={styles.badge}>Apache-2.0</span>
        </div>
      </div>
    </header>
  );
}

function Install() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <span className={styles.prompt}>$</span> Install
        </Heading>
        <p className={styles.sectionLead}>
          One command, on Linux, Windows, or a Mac with Apple Silicon.
        </p>
        <InstallTabs components={['app']} />
        <AppWindow
          name="review"
          width={2480}
          height={1640}
          sizes="(max-width: 1440px) 94vw, 1290px"
          alt="The changes of a task in Ferrus. A comment asks whether a link without a date would expire at once, Nano has answered it and changed two files, and a second comment waits to be sent."
          whole
          eager
        />
      </div>
    </section>
  );
}

function Idea() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <span className={styles.prompt}>$</span> Agents are workers, not
          oracles
        </Heading>
        <p className={styles.sectionLead}>
          Ask a coding agent for a feature, and one model plans it, writes it,
          judges its own work, and tells you that it&apos;s done. Ferrus takes
          the last word away from it. Each step has its own role, and plain
          code decides what happens next.
        </p>
        <Loop />
        <p className={styles.also}>
          That is what we mean by deterministic: not that the model is always
          right, but that the path is always the same. No task skips its checks
          because a model was sure of itself.{' '}
          <Link to="/docs/state-machine">See the state machine →</Link>
        </p>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: 'Start with an idea',
    body: 'Say what you want. Nano, the agent inside Ferrus, reads the project, asks what is unclear, and proposes a specification with milestones. When you save it, it becomes a file in your repository.',
    link: {to: '/docs/app/specs-and-tasks', label: 'Specifications and tasks'},
    picture: {
      name: 'plan',
      width: 1800,
      height: 1240,
      alt: 'A draft of a specification with three requirements and five milestones, and a button to save it.',
    },
  },
  {
    title: 'Let the milestones run',
    body: 'Start one milestone, or all that are ready. Each becomes a task with a Git worktree of its own, so you can go on working. What passes your checks is merged into your files. What fails them goes back to Nano with the report.',
    link: {to: '/docs/app/specs-and-tasks#the-queue', label: 'How the queue works'},
    picture: {
      name: 'tasks',
      width: 1800,
      height: 1166,
      alt: 'The queue is running. Two milestones are done, two are executing at the same time, and one waits for them.',
    },
  },
  {
    title: 'Comment on a line, get a change',
    body: 'Read what a task changed and write comments where something is off. Send them together: Nano changes the code or says why not, and answers below each comment.',
    link: {to: '/docs/app/review', label: 'Reviewing changes'},
    picture: {
      name: 'answer',
      width: 1430,
      height: 816,
      alt: 'A comment at a line of Rust code: "None < Some(now) is true. So a link without a date would be gone at once?" Nano answers that this is right, and that it is corrected and covered by a test.',
    },
  },
];

function Steps() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <span className={styles.prompt}>$</span> How it works
        </Heading>
        {STEPS.map((step) => (
          <div key={step.title} className={styles.step}>
            <div className={styles.stepText}>
              <Heading as="h3" className={styles.stepTitle}>
                {step.title}
              </Heading>
              <p className={styles.sectionLead}>{step.body}</p>
              <Link to={step.link.to}>{step.link.label} →</Link>
            </div>
            <AppWindow
              {...step.picture}
              sizes="(max-width: 996px) 92vw, 700px"
            />
          </div>
        ))}
        <p className={styles.also}>
          Also in the app: an editor with errors, definitions, and completions
          from your language servers, Git with branches and worktrees, token
          usage for each task, MCP servers, and skills.{' '}
          <Link to="/docs/app/files-and-git">See the rest →</Link>
        </p>
      </div>
    </section>
  );
}

const COMPARISON = [
  {
    question: '"It\'s done" means',
    chat: 'The model says so.',
    ferrus: 'Your checks passed, in the worktree and again in your files.',
  },
  {
    question: 'The code is judged by',
    chat: 'The model that wrote it.',
    ferrus: 'Your checks, a Supervisor that did not write it, and you.',
  },
  {
    question: 'The plan is',
    chat: 'Somewhere up in the chat.',
    ferrus: 'A specification in your repository that you can edit and commit.',
  },
  {
    question: 'The state is in',
    chat: 'The context of the model.',
    ferrus: 'A local database that survives a crash and a restart.',
  },
  {
    question: 'When it goes wrong',
    chat: 'You notice, and ask again.',
    ferrus:
      'The task goes back with the report. After a few rounds it stops and says why.',
  },
];

const REASONS = [
  {
    title: 'The models are yours to choose',
    body: 'Use a local server such as LM Studio, or Anthropic, OpenAI, or GitHub Copilot. Planning and coding can each have their own model.',
  },
  {
    title: 'It runs on your computer',
    body: 'There is no Ferrus account and no Ferrus server. Your code goes to the model provider you choose, and with a local one it stays with you.',
  },
  {
    title: 'It is open source',
    body: 'Ferrus is written in Rust, under the Apache 2.0 license. The app, the agent, and the scheduler are in one repository.',
  },
];

function Why() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <span className={styles.prompt}>$</span> Why Ferrus
        </Heading>
        <table className={styles.comparison}>
          <thead>
            <tr>
              <td />
              <th scope="col">One agent in a chat</th>
              <th scope="col">Ferrus</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map((row) => (
              <tr key={row.question}>
                <th scope="row">{row.question}</th>
                <td data-label="Chat">{row.chat}</td>
                <td data-label="Ferrus">{row.ferrus}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={styles.featureGrid}>
          {REASONS.map((reason) => (
            <div key={reason.title} className={styles.featureCard}>
              <Heading as="h3" className={styles.featureTitle}>
                {reason.title}
              </Heading>
              <div className={styles.featureBody}>{reason.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Terminal() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <span className={styles.prompt}>$</span> Prefer the terminal?
        </Heading>
        <div className={styles.twoCol}>
          <div>
            <p className={styles.sectionLead}>
              Ferrus HQ runs the same tasks in a terminal, with the agents you
              already use: Claude Code, Codex, Qwen Code, goose, or opencode.
              One agent plans and reviews, another one writes the code, and
              every submission is reviewed before it is accepted.
            </p>
            <p>
              <Link to="/docs/quickstart">Terminal quickstart →</Link>
            </p>
          </div>
          <div>
            <CodeBlock language="bash">{`curl -fsSL https://ferrus.dev/cli/install.sh | sh

ferrus init
ferrus register --supervisor claude-code --executor codex
ferrus`}</CodeBlock>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Deterministic orchestration of AI coding agents"
      description={DESCRIPTION}>
      <Hero />
      <main>
        <Install />
        <Idea />
        <Steps />
        <Why />
        <Terminal />
      </main>
    </Layout>
  );
}
