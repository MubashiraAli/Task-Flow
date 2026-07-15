const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

let mongod = null;

const connectDB = async () => {
  let uri = process.env.MONGO_URI;

  if (!uri || uri === 'mongodb://localhost:27017/taskflow') {
    try {
      await mongoose.connect(uri);
      console.log(`MongoDB connected: local`);
      return;
    } catch (err) {
      console.log('Local MongoDB not available, starting in-memory MongoDB...');
      mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
      console.log(`In-memory MongoDB started at: ${uri}`);
    }
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
};

module.exports = connectDB;
module.exports.disconnectDB = disconnectDB;
