import mongoose from "mongoose";

const connectDB = async () => {
  try {
    let mongodbURI = process.env.MONGODB_URI;

    if (!mongodbURI) {
      throw new Error("MONGODB_URI not set in .env");
    }

    const projectName = "resume-builder";

    // Remove trailing slash
    if (mongodbURI.endsWith("/")) {
      mongodbURI = mongodbURI.slice(0, -1);
    }

    console.log("🔄 Connecting to MongoDB...");

    await mongoose.connect(`${mongodbURI}/${projectName}`);

    console.log(" Database connected successfully");

    mongoose.connection.on("error", (err) => {
      console.error(" MongoDB error:", err);
    });

  } catch (error) {
    console.error(" Error connecting to MongoDB:", error);
  }
};

export default connectDB;