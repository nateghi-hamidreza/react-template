# React template

A minimal starting point for React apps, built with Vite and TypeScript.

## What's included

- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) for the dev server and builds
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) for linting
- [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) for formatting
- [Vitest](https://vitest.dev) and [React Testing Library](https://testing-library.com/react) for tests
- `@/` import alias for `src`

## Start a project

You need [pnpm](https://pnpm.io). It uses the Node.js and pnpm versions pinned in `package.json`, and downloads them if needed.

```bash
npx tiged nateghi-hamidreza/react-template my-app
cd my-app
git init -b main
pnpm install
pnpm dev
```

Then change the project name in `package.json`, the title in `index.html`, and this README.

## Scripts

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `pnpm dev`          | Start the dev server                             |
| `pnpm build`        | Type-check and build for production              |
| `pnpm preview`      | Preview the production build                     |
| `pnpm check`        | Run the format check, lint, type check and tests |
| `pnpm test`         | Run the tests once                               |
| `pnpm test:watch`   | Rerun tests as you edit                          |
| `pnpm lint`         | Lint the code                                    |
| `pnpm typecheck`    | Check types                                      |
| `pnpm format`       | Format all files                                 |
| `pnpm format:check` | Check formatting                                 |

`pnpm check` also runs before every commit. To skip it once, use `git commit --no-verify`.

## Conventions

Import rules are in [AGENTS.md](AGENTS.md), which coding agents also read.

## Staying up to date

This template is kept up to date with Vite's official [`react-ts` template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) by following its RSS feed in [NetNewsWire](https://netnewswire.com):

```text
https://github.com/vitejs/vite/commits/main/packages/create-vite/template-react-ts.atom
```
