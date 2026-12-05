import mongoose from "mongoose";
import dns from "dns";

// Fallback public DNS servers for local networks that block MongoDB SRV lookups
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (error) {
  console.warn("Could not override DNS servers:", error.message);
}

let isMongoConnected = false;

export const isDBConnected = () =>
  isMongoConnected && mongoose.connection.readyState === 1;

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri || mongoUri.includes("<username>")) {
    console.warn(
      "MONGODB_URI not configured. Running with local JSON portfolio data fallback."
    );
    isMongoConnected = false;
    return false;
  }

  try {
    const connection = await mongoose.connect(mongoUri);
    isMongoConnected = true;

    console.log(`MongoDB connected: ${connection.connection.host}`);
    return true;
  } catch (error) {
    console.warn(
      "MongoDB connection failed, using local JSON fallback:",
      error.message
    );
    isMongoConnected = false;
    return false;
  }
};

export default connectDB;
