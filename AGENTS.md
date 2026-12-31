## Setup & Commands

- Use the Node.js and pnpm versions specified in `package.json`. Install declared dependencies with `pnpm install`.
- Add root runtime dependencies with `pnpm add -w <package>` and root development tools with `pnpm add -Dw <package>`.
- Start the dev server with `pnpm astro dev --background`; manage it with `pnpm astro dev status`, `pnpm astro dev logs`, and `pnpm astro dev stop`.
- Build with `pnpm run build` and preview the build with `pnpm run preview`.
- Run `pnpm run check` before completing code changes. It runs Astro sync, TypeScript, ESLint, and Prettier.
- `pnpm run fix` applies ESLint and Prettier fixes. Review its changes and run `pnpm run check` afterward.

## Project Notes

- This is a static Astro site. Pages are in `src/pages/`, layouts in `src/layouts/`, and reusable components in `src/components/`.
- Content collection schemas are in `src/content.config.ts`; their file-backed records are in `src/content/`.
- Tailwind CSS v4 is configured through `@tailwindcss/vite` and `src/assets/styles/global.css`. Prefer scoped Astro styles for component-specific CSS.
- Do not manually edit generated `.astro/` files or build output in `dist/`.

## Commit Messages

- Follow the existing `<type>: <short description>` style, using lowercase types such as `feat`, `fix`, and `chore`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
