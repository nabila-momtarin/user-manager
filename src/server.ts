// env loading, DB connect, app.listen

import dotenv from "dotenv";
import app from "./app";
import mongoose from "mongoose";

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI!;

//connect to db
async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to DB");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.log("❌ Failed to start server:", err);
  }
}

startServer();
