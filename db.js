// Simple MongoDB connection helper for MongoDB Atlas
// Exposes getDb() which lazily connects and returns the database handle

var MongoClient = require('mongodb').MongoClient;

// Expect a full connection string in env var MONGODB_URI
// Example: mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
var mongoUri = process.env.MONGODB_URI;
var databaseName = process.env.MONGODB_DB || 'shoppingsite';

var cachedClient = null;
var cachedDb = null;

async function connectIfNeeded() {
  if (cachedDb && cachedClient) {
    return cachedDb;
  }

  if (!mongoUri) {
    throw new Error('Missing environment variable MONGODB_URI');
  }

  // Use a single shared client across the app
  cachedClient = new MongoClient(mongoUri, {
    // Stable defaults for Node driver v5
    serverSelectionTimeoutMS: 10000
  });

  await cachedClient.connect();
  cachedDb = cachedClient.db(databaseName);
  return cachedDb;
}

async function getDb() {
  return await connectIfNeeded();
}

module.exports = {
  getDb
};


