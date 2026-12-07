import js from "@eslint/js";
import globals from "globals";
import pluginCypress from "eslint-plugin-cypress";

export default [
  js.configs.recommended,
  {
    files: ["cypress.config.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.node,
      },
    },
  },
  {
    files: ["cypress/**/*.js", "**/*.cy.js"],
    plugins: {
      cypress: pluginCypress,
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.mocha,
        cy: "readonly",
        Cypress: "readonly",
        expect: "readonly",
        assert: "readonly",
      },
    },
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "cypress/no-unnecessary-waiting": "warn",
    },
  },
  {
    ignores: ["node_modules/**", "cypress/videos/**", "cypress/screenshots/**"],
  },
];