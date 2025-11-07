import mongoose from "mongoose";
const URI = process.env.URI;

// console.log(uri);

const dbConnection = async (uri) => {
  try {
    await mongoose.connect(URI || uri);
    console.log("connected to mongodb database");
  } catch (error) {
    console.log("Database Connection failed", error.message);
  }
};

export default dbConnection;
