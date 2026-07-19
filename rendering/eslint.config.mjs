import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    files: ["src/mh-web-core/ui-kit/src/**/*.{ts,tsx}"],
    ignores: [
      "src/mh-web-core/ui-kit/src/**/*.stories.ts",
      "src/mh-web-core/ui-kit/src/**/*.stories.tsx",
      "src/mh-web-core/ui-kit/src/api/**",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/api/generated/**", "**/api/generated"],
              message:
                "Do not import generated API clients directly from ui-kit. Use sdk-api adapters instead.",
            },
          ],
        },
      ],
    },
  },
  { 
    rules: {
      // Don't force alt for <Image/> (sourced from Sitecore media)
      "jsx-a11y/alt-text": "off",
    },
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
