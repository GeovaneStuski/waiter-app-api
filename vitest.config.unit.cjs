const { mergeConfig } = require('vitest/config');
const baseConfig = require('./vitest.config.base.cjs');

module.exports = mergeConfig(baseConfig, {
  test: {
    name: 'unit',
    include: ['src/**/*.spec.ts'],
    exclude: ['src/**/*.int-spec.ts', 'test/**/*.e2e-spec.ts'],
    setupFiles: ['test/setup/unit.setup.ts'],
  },
});
