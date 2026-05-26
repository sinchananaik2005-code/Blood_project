const mongoose = require("mongoose");
const colors = require("colors");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected Successfully".bgGreen.white);
  } catch (error) {
    console.error("MongoDB Connection Error".bgRed.white, error);
    process.exit(1);
  }
};
module.exports = connectDB;
