import { afterAll } from 'vitest';
import { disconnectDatabase } from '../helpers/mongo-test';
import { applyTestEnvironment } from '../helpers/test-env';

applyTestEnvironment();

afterAll(async () => {
  await disconnectDatabase();
});
