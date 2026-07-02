// @ts-check
import { FlatCompat } from "@eslint/eslintrc";
import { baseConfig } from "./base.js";

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

/** @type {import('eslint').Linter.Config[]} */
export const nextConfig = [
  ...baseConfig,
  ...compat.extends("next/core-web-vitals"),
];

export default nextConfig;
