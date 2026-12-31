import type {ReactNode} from 'react';
import clsx from 'clsx';

import styles from './styles.module.css';

type Actor = 'model' | 'ferrus' | 'you';

const LEGEND: Array<{actor: Actor; label: string}> = [
  {actor: 'model', label: 'a model works'},
  {actor: 'ferrus', label: 'Ferrus decides'},
  {actor: 'you', label: 'you decide'},
];

const STEPS: Array<{name: string; actor: Actor; who: string; body: string}> = [
  {
    name: 'Plan',
    actor: 'model',
    who: 'Supervisor',
    body: 'Asks what is unclear, and writes a specification with milestones.',
  },
  {
    name: 'Approve',
    actor: 'you',
    who: 'You',
    body: 'No milestone starts until you say so.',
  },
  {
    name: 'Build',
    actor: 'model',
    who: 'Executor',
    body: 'Works on one task, in a Git worktree of its own.',
  },
  {
    name: 'Check',
    actor: 'ferrus',
    who: 'Ferrus',
    body: 'Runs your commands. If one fails, the task goes back to Build.',
  },
  {
    name: 'Merge',
    actor: 'ferrus',
    who: 'Ferrus',
    body: 'Brings the work into your files and checks it again. If that fails, takes it back.',
  },
  {
    name: 'Review',
    actor: 'you',
    who: 'You + Supervisor',
    body: 'Read the change and comment on lines. What is wrong becomes a new task.',
  },
];

/** The way of a task, and who has the say at each step. */
export default function Loop(): ReactNode {
  return (
    <figure className={styles.loop}>
      <figcaption className={styles.legend}>
        {LEGEND.map(({actor, label}) => (
          <span key={actor} className={styles[actor]}>
            <i aria-hidden="true" />
            {label}
          </span>
        ))}
      </figcaption>
      <ol className={styles.steps}>
        {STEPS.map((step) => (
          <li key={step.name} className={clsx(styles.step, styles[step.actor])}>
            <span className={styles.name}>{step.name}</span>
            <span className={styles.who}>{step.who}</span>
            <span className={styles.body}>{step.body}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
