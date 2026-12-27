import { defineConfig } from 'oxfmt';
import ultracite from 'ultracite/oxfmt';

export default defineConfig({
  ...ultracite,
  jsxSingleQuote: false,
  singleQuote: true,
});
