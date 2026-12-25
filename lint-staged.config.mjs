export default {
  'src/**/*.{js,ts,jsx,tsx,astro}': [
    () => 'pnpm check:astro',
    'eslint --fix --max-warnings 0 --no-warn-ignored',
    'prettier -w --ignore-unknown',
  ],
  '**/*.{json,md,mdx,css}': ['prettier -w --ignore-unknown'],
};
