export default {
  'src/**/*.{js,ts,jsx,tsx,astro}': [() => 'pnpm check:astro', 'eslint --fix', 'prettier --write'],
  '*.{json,md,css}': ['prettier --write'],
};
