interface MountMongoUrlInput {
  user?: string;
  password?: string;
  host?: string;
  port?: string;
  database?: string;
}

export function moundMongoUrl({
  user,
  password,
  host = 'localhost',
  port = '27017',
  database,
}: MountMongoUrlInput): string {
  if (!user || !password) {
    throw new Error('Missing mongo credentials');
  }

  const databasePath = database ? `/${database}` : '';

  return `mongodb://${user}:${password}@${host}:${port}${databasePath}?authSource=admin`;
}
