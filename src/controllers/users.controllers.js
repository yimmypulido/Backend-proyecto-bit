import mongoose from "mongoose";
import { usersModel } from "../models/users.models.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from "../config/env.config.js";


export async function getUsers(req,res) {

    try {
        
        const users = await usersModel.find();

        if( users.length === 0){

           return res.status(404).json({ok:false, msg : 'No Existen Usuarios'})

        }

        return res.status(200).json({ok: true, msg: 'Usuarios encontrados', data : users})

    } catch (error) {
        
        console.log(error),
        res.status(500).json({ok : false, msg: 'No Se Encontraron Los Usuarios', error: error.message})

    }
    
}

export async function getOneUsers(req,res) {

    try {
        
        const id = req.params.id

        if( !mongoose.Types.ObjectId.isValid(id)){

            return res.status(403).json({ok: false, msg: 'ID Incorrecto'})

        }

        const users = await usersModel.findById(id)

        return res.status(200).json({ ok: true, msg : 'Usuario Encontrado', data : users})

    } catch (error) {
        
        console.log(error);
        return  res.status(404).json({ok: false, msg: 'No Existe El Usuario'})

    }   
    
}

export async function createUsers(req,res) {

    try {
        
    const { name, email, password } = req.body
    const users = await usersModel.create({ name, email, password })
    users.password = undefined
    
    return res.status(201).json(({ok: true, msg: 'Usuario Creado', data: users}))

} catch (error) {
    
    console.log(error);
    return res.status(500).json({ok:false, msg: 'No Se Pudo Crear El Usuario', error : error.message})

    }
}


export async function deleteUsers(req,res) {

    try {
        
        const id = req.params.id
        if( !mongoose.Types.ObjectId.isValid(id)){

            return res.status(403).json({ok:false, msg: 'ID Incorrecto'})

        }



        const user = await usersModel.findByIdAndDelete(id);

        return res.status(200).json({ok:true, msg: 'Usuario Eliminado', data: user})

    } catch (error) {
        
        console.log(error)
        return res.status(500).json({ok:false, msg: 'Usuario No ELiminado'})

    }
    
    
}

export async function updateUsers(req,res) {

    try {
        
        const id = req.params.id
        const data = req.body
        const user = await usersModel.findByIdAndUpdate(id, data, {new: true, runValidators:true})

        return res.status(200).json({ok:true, msg: 'Usuario Actualizado', data:user})

    } catch (error) {
        
        console.log(error)
        return res.status(500).json({ok:false, msg: 'Usuario No Actualizado'})

    }
    
}

export async function login(req,res) {

    try {
        
        const {email, password}= req.body;
        const userFound = await usersModel.findOne({email: email}).select('+password')

        if(!userFound){

                return res.status(404).json({ok: false, msg: 'Usuario no encontrado'})

        }

        const isMatch = await bcrypt.compare(password, userFound.password);

        if(!isMatch){

            return res.status(401).json({ok: false, msg : 'Contraseña Incorrecta'})

        }

        userFound.password = undefined
        const token = jwt.sign({ id: userFound._id, role: userFound.role }, env.jwt) 

        res.cookie('token', token, {httpOnly: true})
        return res.status(200).json({ok: true, msg: 'Inicio exitoso', data: {role: userFound.role}})

    } catch (error) {
        
        console.log(error)
        return res.status(500).json({ok:false, msg : 'Server Error', data : error.message})

    }
    
}


export function getSession(req, res) {
    res.set('Cache-Control', 'no-store');
    return res.json({ok: true, data: {role: req.user.role}});
}

export async function loggedOut(req,res) {

    try {
        
        res.clearCookie('token');
        res.status(200).json({ok:true, msg : 'Sesion Finalizada'})

    } catch (error) {
        
        console.log(error)
        return res.status(500).json({ok:false, msg : 'Server Error', data : error.message})
    }
    
}