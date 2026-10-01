import { configDotenv } from "dotenv";

configDotenv();


export const env ={

port: process.env.PORT,
urlDB: process.env.urlDB,
jwt: process.env.JWT_SECRET

}