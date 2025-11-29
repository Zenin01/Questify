const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/questify';
  return mongoose.connect(uri, {
    // options if needed
  });
}

module.exports = { connectDB };
