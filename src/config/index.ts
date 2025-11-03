// src/config/index.ts
import dotenv from "dotenv";
dotenv.config();

export const config = {
  PORT: process.env.PORT || 5000,
  DATABASE_URI: process.env.DB_URI, // <--- use the same name as in .env
  NODE_ENV: process.env.NODE_ENV,
  FRONTEND_URL: process.env.FRONTEND_URL,
  LOG_LEVEL: process.env.LOG_LEVEL,

  ACCESS_TOKEN_SECRET:process.env.ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRY:process.env.ACCESS_TOKEN_EXPIRY,

  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,


};
