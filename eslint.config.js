import js from "@eslint/js";
import ts from "typescript-eslint";
import astro from "eslint-plugin-astro";

export default [
  { ignores: ["dist/**", ".astro/**", "playwright-report/**", "test-results/**"] },
  { ...js.configs.recommended, files: ["**/*.ts"] },
  ...ts.configs.recommended,
  ...astro.configs.recommended,
];
