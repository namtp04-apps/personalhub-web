import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['./src/index.ts', 'src/tanstack.ts'],
  format: 'esm',
  dts: true,
  splitting: false,
  sourcemap: true,
  treeshake: true,
  outDir: 'dist',
  clean: true,
  watch: false,
  minify: false,
  target: 'es2022',
  external: ['react', '@tanstack/react-table'],
});
