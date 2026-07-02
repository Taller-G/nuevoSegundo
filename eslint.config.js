import js from "@eslint/js";
import globals from "globals";

/** @type {import("eslint").Linter.FlatConfig[]} */
export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      // ── Possible errors ──────────────────────────────────────────────
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-debugger": "error",
      "no-duplicate-imports": "error",

      // ── Best practices ───────────────────────────────────────────────
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "prefer-const": "error",
      "prefer-arrow-callback": "error",
      "object-shorthand": "error",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-shadow": "error",

      // ── Clean Architecture guards ─────────────────────────────────────
      // Prevent domain from importing application/infrastructure/interfaces
      // Prevent application from importing infrastructure/interfaces
      // (These are enforced by convention and code review; ESLint enforces
      //  the no-restricted-imports rule below as a first line of defence.)
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/infrastructure/**", "**/interfaces/**"],
              message:
                "Domain & Application layers must NOT import from infrastructure or interfaces.",
            },
          ],
        },
      ],
    },
  },
  {
    // Relax the no-restricted-imports rule for infrastructure & interfaces
    // layers — they are allowed to import from application and domain.
    files: [
      "src/infrastructure/**/*.js",
      "src/interfaces/**/*.js",
    ],
    rules: {
      "no-restricted-imports": "off",
    },
  },
  {
    // Allow console in infrastructure (logging, debug adapters)
    files: ["src/infrastructure/**/*.js"],
    rules: {
      "no-console": "off",
    },
  },
  {
    ignores: ["node_modules/**", "dist/**", "coverage/**"],
  },
];
