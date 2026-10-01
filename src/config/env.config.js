import { configDotenv } from "dotenv";

configDotenv();


export const env = {
  port: process.env.PORT ? parseInt(process.env.PORT) : 3000,
  urlDB: process.env.urlDB || process.env.DBURL,
  jwt: process.env.JWT_SECRET || process.env.JWT_SECRET,
}