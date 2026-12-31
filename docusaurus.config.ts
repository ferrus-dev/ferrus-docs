import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'ferrus',
  tagline: 'Deterministic orchestration of AI agents for real software work.',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://ferrus.dev',
  baseUrl: '/',
  // Set the production url of your site here
  //url: 'https://ferrus.dev',
  // For GitHub pages deployment under /<projectName>/
  //baseUrl: '/ferrus-docs/',

  // GitHub pages deployment config.
  organizationName: 'ferrus-dev',
  projectName: 'ferrus-docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl:
            'https://github.com/ferrus-dev/ferrus-docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/ferrus-social-card.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'FERRUS',
      logo: {
        alt: 'ferrus',
        src: 'img/favicon.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'app',
          label: 'Desktop app',
          position: 'left',
          className: 'navbar__link--accent',
        },
        {
          type: 'docSidebar',
          sidebarId: 'terminal',
          label: 'Terminal',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'nano',
          label: 'Nano',
          position: 'left',
        },
        {
          type: 'docSidebar',
          sidebarId: 'concepts',
          label: 'Concepts',
          position: 'left',
        },
        {
          href: 'https://github.com/ferrus-dev/ferrus',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Desktop app',
          items: [
            {label: 'Get started', to: '/docs/app'},
            {label: 'Specifications and tasks', to: '/docs/app/specs-and-tasks'},
            {label: 'Review changes', to: '/docs/app/review'},
            {label: 'Files and Git', to: '/docs/app/files-and-git'},
            {label: 'Models and settings', to: '/docs/app/settings'},
          ],
        },
        {
          title: 'Terminal',
          items: [
            {label: 'Quickstart', to: '/docs/quickstart'},
            {label: 'HQ commands', to: '/docs/hq'},
            {label: 'Supported agents', to: '/docs/agents'},
            {label: 'Configuration', to: '/docs/configuration'},
            {label: 'Migrating from 0.2.x', to: '/docs/migration'},
          ],
        },
        {
          title: 'Learn more',
          items: [
            {label: 'Nano', to: '/docs/nano'},
            {label: 'Local models', to: '/docs/local-models'},
            {label: 'State machine', to: '/docs/state-machine'},
            {label: 'Repository graph', to: '/docs/repository-graph'},
            {label: 'Project memory', to: '/docs/project-memory'},
          ],
        },
        {
          title: 'Project',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/ferrus-dev/ferrus',
            },
            {
              label: 'crates.io',
              href: 'https://crates.io/crates/ferrus',
            },
            {
              label: 'Issues',
              href: 'https://github.com/ferrus-dev/ferrus/issues',
            },
            {
              label: 'Contributing',
              href: 'https://github.com/ferrus-dev/ferrus/blob/main/CONTRIBUTING.md',
            },
            {label: 'About', to: '/about'},
            {label: 'Contact', to: '/contact'},
            {label: 'Privacy', to: '/privacy'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ferrus · <a href="https://github.com/ferrus-dev/ferrus/blob/main/LICENSE">Apache-2.0</a> · <a href="/security">Security</a>`,
    },
    prism: {
      theme: prismThemes.vsDark,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['rust', 'toml', 'bash', 'powershell'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
