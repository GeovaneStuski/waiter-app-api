export function moundMongoUrl(user?: string, password?: string): string {
  if (!user || !password) {
    throw Error('Está faltando algum parametro!');
  }

  return `mongodb://${user}:${password}@localhost:27017`;
}
