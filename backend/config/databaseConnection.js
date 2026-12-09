const mongoose = require("mongoose");

let connectionPromise;

const databaseConnection = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is missing");
  }

  if (!connectionPromise) {
    console.log("Connecting to MongoDB...");

    connectionPromise = mongoose
      .connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
      })
      .then((data) => {
        console.log(
          "MongoDB connected:",
          data.connection.host
        );
        return data.connection;
      })
      .catch((error) => {
        console.error(
          "MongoDB connection failed:",
          error.message
        );
        throw error;
      })
      .finally(() => {
        connectionPromise = undefined;
      });
  }

  return connectionPromise;
};

module.exports = databaseConnection