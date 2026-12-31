# ferrus-docs

Documentation site for [**ferrus**](https://github.com/ferrus-dev/ferrus) —
deterministic orchestration of AI agents for real software work.

Built with [Docusaurus](https://docusaurus.io/) and deployed to
[ferrus.dev](https://ferrus.dev/).

## Local development

```bash
npm install
npm start
```

Opens at <http://localhost:3000/ferrus-docs/>.

## Build

```bash
npm run build
npm run serve
```

`npm run build` produces static files in `build/`. The
[`deploy.yml`](./.github/workflows/deploy.yml) workflow rebuilds and
publishes the site to GitHub Pages on every push to `main`.

## Structure

```
docs/                    # content (markdown)
└── app/                 # the desktop app; the other sections are in sidebars.ts
src/
├── components/
│   ├── AppWindow/       # a picture of the desktop app
│   ├── FerrusLogo/      # the terminal block-character FERRUS banner
│   ├── InstallTabs/     # install commands for each system
│   ├── Loop/            # the way of a task, and who decides at each step
│   └── IsoGrid/         # 8-bit isometric grid background
├── css/custom.css       # black/orange theme
└── pages/index.tsx      # homepage
static/app/, static/nano/ # install scripts behind ferrus.dev/app and ferrus.dev/nano
static/_redirects        # ferrus.dev/cli -> the latest release
static/img/app/          # pictures of the desktop app
static/img/favicon.svg
docusaurus.config.ts
sidebars.ts
```

## Pictures of the desktop app

The pictures in `static/img/app/` show the real window with an invented project and a scripted model. They were taken
with the `tour` test of ferrus
([how to run it](https://github.com/ferrus-dev/ferrus/blob/main/docs/contributing/development.md#desktop)) in the dark
theme, and saved as WebP in two sizes: `<name>-<width>.webp` and one with half of that width.
