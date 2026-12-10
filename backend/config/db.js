const mongoose = require('mongoose');

/**
 * Connects to MongoDB Atlas using MONGODB_URI from backend/.env.
 * Never logs the connection string so database credentials stay private.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri || mongoUri === 'your_mongodb_atlas_connection_string_here') {
    throw new Error(
      'MONGODB_URI is not set in backend/.env. Add your MongoDB Atlas connection string locally before starting the server.'
    );
  }

  try {
    const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log(`MongoDB Atlas connected: ${conn.connection.host} (db: ${conn.connection.name})`);
    return conn;
  } catch (atlasErr) {
    const localUri = process.env.LOCAL_MONGODB_URI || 'mongodb://127.0.0.1:27017/campuscare';
    console.warn(`MongoDB Atlas unreachable (${atlasErr.message}). Falling back to local MongoDB...`);
    const conn = await mongoose.connect(localUri, { serverSelectionTimeoutMS: 5000 });
    console.log(`Local MongoDB connected: ${conn.connection.host} (db: ${conn.connection.name})`);
    return conn;
  }
};

module.exports = connectDB;
