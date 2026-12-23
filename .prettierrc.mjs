/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
export default {
  printWidth: 120,
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'es5',
  useTabs: false,
  proseWrap: 'never',
  bracketSpacing: true,
  arrowParens: 'always',

  tailwindStylesheet: './src/assets/styles/global.css',

  plugins: [
    'prettier-plugin-astro',
    'prettier-plugin-organize-imports',
    'prettier-plugin-css-order',
    'prettier-plugin-tailwindcss',
  ],

  overrides: [{ files: '*.astro', options: { parser: 'astro' }, printWidth: 1200 }],
};
