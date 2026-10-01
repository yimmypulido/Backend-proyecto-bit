import jwt from 'jsonwebtoken'
import { env } from '../config/env.config.js';


export function auth(req,res,next){

    try {
        
        const {token} = req.cookies;

        if(!token){

            return res.status(404).json({ok:false, msg: 'Es Necesario El token'})
        }

        const tokenDecode = jwt.verify(token, env.jwt)

        next();

    } catch (error) {
        
        console.log(error)
        res.status(401).json({ok: false, msg: 'token invalido'})

    }

}