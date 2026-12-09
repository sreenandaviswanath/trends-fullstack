const mongoose = require("mongoose");

const databaseConnection = async () => {
  try {
    const data = await mongoose.connect(process.env.MONGODB_URI);

    console.log(
      `Database connected: ${data.connection.host}`
    );

  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    throw err;
  }
};

module.exports = databaseConnection;