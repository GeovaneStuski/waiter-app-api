import mongoose from 'mongoose';

export async function clearDatabase(): Promise<void> {
  if (!mongoose.connection.db) {
    return;
  }

  const collections = await mongoose.connection.db.collections();

  await Promise.all(collections.map((collection) => collection.deleteMany({})));
}

export async function disconnectDatabase(): Promise<void> {
  if (
    mongoose.connection.readyState !== mongoose.ConnectionStates.disconnected
  ) {
    await mongoose.disconnect();
  }
}
