export function applyTestEnvironment(): void {
  process.env.JWT_SECRET = process.env.JWT_SECRET ?? 'test-access-secret';
  process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '15m';
  process.env.JWT_REFRESH_SECRET =
    process.env.JWT_REFRESH_SECRET ?? 'test-refresh-secret';
  process.env.JWT_REFRESH_EXPIRES_IN =
    process.env.JWT_REFRESH_EXPIRES_IN ?? '7d';
  process.env.MONGO_INITDB_ROOT_USERNAME =
    process.env.MONGO_INITDB_ROOT_USERNAME ?? 'test_root';
  process.env.MONGO_INITDB_ROOT_PASSWORD =
    process.env.MONGO_INITDB_ROOT_PASSWORD ?? 'test_password';
  process.env.MONGO_HOST = process.env.MONGO_HOST ?? 'localhost';
  process.env.MONGO_PORT = process.env.MONGO_PORT ?? '27018';
  process.env.MONGO_DB = process.env.MONGO_DB ?? 'waiterapp_test';
  process.env.INITIAL_USER_NAME = process.env.INITIAL_USER_NAME ?? 'Test Admin';
  process.env.INITIAL_USER_EMAIL =
    process.env.INITIAL_USER_EMAIL ?? 'admin@test.com';
  process.env.INITIAL_USER_PASSWORD =
    process.env.INITIAL_USER_PASSWORD ?? '123456';
  process.env.INITIAL_USER_ROLE = process.env.INITIAL_USER_ROLE ?? 'staff';
}

export function getMongoTestUri(): string {
  const user = process.env.MONGO_INITDB_ROOT_USERNAME ?? 'test_root';
  const password = process.env.MONGO_INITDB_ROOT_PASSWORD ?? 'test_password';
  const host = process.env.MONGO_HOST ?? 'localhost';
  const port = process.env.MONGO_PORT ?? '27018';
  const database = process.env.MONGO_DB ?? 'waiterapp_test';

  return `mongodb://${user}:${password}@${host}:${port}/${database}?authSource=admin`;
}
