import typescript from '@typescript-eslint/eslint-plugin';
import globals from 'globals';
import core from 'ultracite/eslint/core';

export default [
  ...core,
  {
    // This rule detects empty test files and should only run for tests.
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    ignores: ['**/*.test.*', '**/*.spec.*', '**/__tests__/**'],
    rules: {
      'sonarjs/no-empty-test-file': 'off',
    },
  },
  {
    ignores: ['**/*.json'],
  },
  {
    rules: {
      // Preserve the project's existing style policy during the toolchain upgrade.
      'sonarjs/shorthand-property-grouping': 'off',
      'unicorn/no-top-level-side-effects': ['error', { checkUnknownCalls: false }],
      'unicorn/no-unnecessary-default-arguments': 'off',
      'unicorn/no-unnecessary-parameters': 'off',
      'unicorn/prefer-combined-guards': 'off',
      'unicorn/prefer-continue': ['error', { checkShortBodies: true, maximumStatements: 1 }],
      'unicorn/prefer-minimal-ternary': [
        'error',
        { checkComputedMemberAccess: false, checkVaryingBase: false },
      ],
      'unicorn/prefer-ternary': [
        'error',
        'always',
        { checkComputedMemberAccess: false, checkVaryingBase: false },
      ],
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: { parserOptions: { project: false } },
    rules: {
      ...typescript.configs['flat/disable-type-checked'].rules,
      'require-await': 'off',
    },
  },
  {
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    languageOptions: { globals: globals.node },
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'unicorn/consistent-arrow-return-style': 'off',
    },
  },
  {
    files: ['src/**/index.ts', 'stylelint.config.mjs'],
    rules: {
      'unicorn/no-barrel-files': 'off',
    },
  },
  {
    files: ['tests/cli/init.test.ts', 'tests/index.test.ts', 'tests/mcp/server.test.ts'],
    rules: {
      // Webpack requires inline magic comments to assign stable async chunk names.
      'no-inline-comments': 'off',
    },
  },
];
