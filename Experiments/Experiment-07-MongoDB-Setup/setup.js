// Experiment 7: Connect to MongoDB (local or Atlas) and create studentDB.students
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

async function main() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log('Connected to MongoDB successfully.');

    const db = client.db(DB_NAME);
    const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();

    if (existing.length === 0) {
      await db.createCollection(COLLECTION_NAME);
      console.log(`Created collection "${COLLECTION_NAME}" in database "${DB_NAME}".`);
    } else {
      console.log(`Collection "${COLLECTION_NAME}" already exists in "${DB_NAME}".`);
    }
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('MongoDB setup failed:', err.message);
  process.exit(1);
});
