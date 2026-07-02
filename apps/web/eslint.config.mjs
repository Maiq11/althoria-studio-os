import { nextConfig } from "@althoria/eslint-config/next.js";

/** @type {import('eslint').Linter.Config[]} */
const config = [
  ...nextConfig,
  {
    ignores: [".next/**", "node_modules/**"],
  },
];

export default config;
