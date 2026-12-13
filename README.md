# Job Alert LK — Landing Page

Landing page for the **Job Alert LK** Chrome extension (also compatible with Brave and Edge), built with [Astro](https://astro.build), TypeScript (strict), Tailwind CSS v4, and React.

See [docs/PROJECT_BRIEF.md](./docs/PROJECT_BRIEF.md) for the full product brief, design tokens, and section copy.

## Commands

All commands are run from the root of the project:

| Command | Action |
| :--- | :--- |
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the local dev server at `http://localhost:4321` |
| `npm run build` | Builds the production site to `./dist/` |
| `npm run preview` | Previews the production build locally before deploying |
| `npm run astro -- --help` | Gets help using the Astro CLI |

## Project Structure

```text
├── docs/
│   └── PROJECT_BRIEF.md
├── public/
├── src/
│   ├── assets/
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```
