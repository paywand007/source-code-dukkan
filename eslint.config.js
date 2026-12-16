// Lint rules for the Dukkan case. Run with: npx eslint .
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["node_modules/**", "week*/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended
);
