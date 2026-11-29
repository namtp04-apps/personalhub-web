//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config';
import { config } from '@repo/eslint-config/react-internal';

export default [
  ...config,
  ...tanstackConfig,
  {
    ignores: ['eslint.config.js', 'prettier.config.js'],
  },
];
