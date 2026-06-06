const { mergeConfig } = require('vitest/config');
const baseConfig = require('./vitest.config.base.cjs');

module.exports = mergeConfig(baseConfig, {
  test: {
    name: 'integration',
    include: ['src/**/*.int-spec.ts'],
    setupFiles: ['test/setup/integration.setup.ts'],
    testTimeout: 30000,
    hookTimeout: 30000,
  },
});
