const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("DataBase is Connected", conn.connection.host);
  } catch (error) {
    console.log("DataBase is Failed", error);
  }
};

module.exports = connectDB;
