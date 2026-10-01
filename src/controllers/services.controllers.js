import mongoose from "mongoose";
import { servicesModel } from "../models/services.models.js";



export async function getServices(req,res) {

 try {
    
       const services = await servicesModel.find();

    if(services.length === 0){

        res.status(404).json({ok: false, message: 'No Existen Servicios'})

    }else{

        res.status(200).json({ok:true, message: 'Servicios Encontrados', data : services})

    }
    

 } catch (error) {
    
    console.log(error)
    res.status(500).json({ok: false, message: 'No se encontro El Servicio'})

 }
}

export async function getOneService(req,res) {
    
    try {
        
        const id = req.params.id

        if(!mongoose.Types.ObjectId.isValid(id)){

            res.status(403).json({ok:false, msg: 'ID Invalido'})
        }

        const service = await servicesModel.findById(id)

        res.status(200).jsom({ok:true, message: 'Servicio Encontrado', data: service})

    } catch (error) {

        console.log(error)
        res.status(404).json({ok:true, message: 'Servicio No Encontrado', message:error })

    }

}


export async function createServices(req,res) {

    try {
        
        const data = req.body
    const service = await servicesModel.create(data)
    
    res.status(200).json({ok:true, message: 'Se Creo El servicio', data: service})

    } catch (error) {
        
     console.log(error)
     res.status(500).jsom({ok:false, message:'No Se Creo El Servicio', data: error})

    }

}

export async function updateServices(req,res) {

    try {
        
        const id = req.params.id
        const data = req.body
        const service = await servicesModel.findByIdAndUpdate(id,data, {new: true})

        res.status(200).json({ok:true, message:'Se Actualizo El Servicio', data : service})
        
    } catch (error) {
        
        console.log(error)
        res.status(400).json({ok:true, message: 'No Se Pudo Actualizar El Servicio'})

    }
    
}

export async function deleteServices(req,res) {
    
  try {
    
        const id = req.paras.id
        const services = await servicesModel.findByIdAndDelete(id)

        res.status(200).json({ok:true, message:'Servicio Eliminado', data: services})

  } catch (error) {

        console.log(error)
        res.status(500).json({ok:false, message: 'No Se Elimino El Servicio'})

  }

}