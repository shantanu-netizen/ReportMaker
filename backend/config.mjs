import dotenv from "dotenv";
dotenv.config();

export const config = {
    port: process.env.PORT || 5000,
    mongoDB: process.env.mongoDB || "mongodb://localhost:27017/reportMaker",
    secretMessage: process.env.secretMessage || "default_secret_key",
};