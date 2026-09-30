import mongoose from "mongoose";
import { env } from "./env.config.js";



export async function connectedDB() {

    try {
        
        await mongoose.connect(env.urlDB)
        console.log('Conectado A La Base De Datos')

    } catch (error) {
        
        console.log(error)
        console-log('Error Al Conectar A La Base De Datos')

    }
    
}
