const path = require('node:path');
const { defineConfig } = require('vitest/config');

module.exports = defineConfig({
  resolve: {
    alias: {
      src: path.resolve(process.cwd(), 'src'),
      test: path.resolve(process.cwd(), 'test'),
    },
  },
  test: {
    globals: true,
    environment: 'node',
    reporters: ['default'],
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage',
      reporter: ['text', 'html'],
      exclude: ['dist/**', 'test/**', '**/*.module.ts', '**/*.dto.ts'],
    },
  },
});
