import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// One sidebar for each section of the navigation bar.
const sidebars: SidebarsConfig = {
  app: [
    'app/start',
    'app/specs-and-tasks',
    'app/review',
    'app/files-and-git',
    'app/settings',
  ],
  terminal: ['quickstart', 'hq', 'agents', 'configuration', 'migration'],
  nano: ['nano', 'nano-standalone', 'nano-hq', 'local-models'],
  concepts: [
    'state-machine',
    'spec-and-milestones',
    'repository-graph',
    'project-memory',
  ],
};

export default sidebars;
