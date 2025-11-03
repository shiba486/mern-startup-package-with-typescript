import mongoose, { ConnectOptions } from "mongoose";
import { config } from "src/config";
import { logger } from "./winston";

const clientOptions: ConnectOptions = {
  appName: "library-management-system",
  dbName: "libraryDB",
  serverApi: {
    version: "1",
    strict: true,
    deprecationErrors: true,
  },
};

export const connectToDatabase = async (): Promise<void> => {
  if (!config.DATABASE_URI) {
    throw new Error("Mongodb URI is not defined in the configuration.");
  }

  try {
    await mongoose.connect(config.DATABASE_URI, clientOptions);
    logger.info("Connected to the database successfully.", {
      Options: clientOptions,
    });
  } catch (error) {
    if (error instanceof Error) throw error;
    logger.error("Error connecting to the database", error);
  }
};

export const disconnectFromDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
  } catch (error) {
    if (error instanceof Error) throw new Error(error.message);
    logger.warn("Error disconnecting from the database", error);
  }
};
