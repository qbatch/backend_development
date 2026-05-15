const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

let db;

async function DbConnection() {
  if (db) {
    return db;
  }

  try {
    await client.connect();
    console.log("Connected successfully to server");
    db = client.db('myDatabase');
    return db;
  } catch (error) {
    console.error('Database connection error:', error);
    throw error;
  }
}

module.exports = { client, DbConnection };
