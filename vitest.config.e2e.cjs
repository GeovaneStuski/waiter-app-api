const { mergeConfig } = require('vitest/config');
const baseConfig = require('./vitest.config.base.cjs');

module.exports = mergeConfig(baseConfig, {
  test: {
    name: 'e2e',
    include: ['test/**/*.e2e-spec.ts'],
    setupFiles: ['test/setup/e2e.setup.ts'],
    testTimeout: 30000,
    hookTimeout: 30000,
  },
});
