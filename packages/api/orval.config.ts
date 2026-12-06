import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: {
      target: 'http://localhost:8080/v1/api-docs',
    },
    output: {
      clean: true,
      mode: 'tags-split',
      target: './src/generated',
      schemas: './src/models',
      client: 'react-query',
      httpClient: 'axios',
      operationManifest: true,

      override: {
        mutator: {
          path: './src/mutator/custom-instance.ts',
          name: 'customInstance',
        },
      },
    },
  },
});
