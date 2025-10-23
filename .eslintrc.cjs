module.exports = {
  env: {
    node: true,
    es2021: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:import/recommended",
    "plugin:promise/recommended",
    "plugin:node/recommended",
    "plugin:prettier/recommended"
  ],
  plugins: ["prettier"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {
    // Code style
    "prettier/prettier": ["error"],
    "no-unused-vars": ["warn"],
    "no-console": ["warn"],
    "no-var": "error",
    "prefer-const": "warn",

    // Import order
    "import/order": [
      "warn",
      {
        groups: ["builtin", "external", "internal", ["parent", "sibling"]],
        "newlines-between": "always",
        alphabetize: { order: "asc", caseInsensitive: true },
      },
    ],

    // Node.js
    "node/no-unsupported-features/es-syntax": "off",
    "node/no-missing-import": "off",
  },
  ignorePatterns: ["node_modules/", "dist/"],
};
