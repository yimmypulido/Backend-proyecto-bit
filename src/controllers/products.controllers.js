import mongoose from "mongoose";
import { productsModel } from "../models/products.models.js";


export async function getProducts(req,res) {

    try {
        
        const products = await productsModel.find();

        if( products.length === 0 ){

            res.status(404).json({ok: false, message: 'No Existen Productos'})

        }else{

           res.status(200).json({ok: true, message : 'Producto Encontrado', data : products})

        }



    } catch (error) {
        
        console.log(error);
        res.status(500).json({ok: false, message: 'No se pudo obtener el producto', error: error.message || error})

    }
    
}


export async function getOneProduct(req,res) {
    
    try {
    
      const id = req.params.id

        if(!mongoose.Types.ObjectId.isValid(id)){

            return res.status(403).json({ok: false, message: 'ID Invalido'})

        }

      const products = await productsModel.findById(id)
       
      res.status(200).json({ok:true, message: 'Producto Encontrado', data: products})

    } catch (error) {
     
      console.log(error)
      res.status(500).json({ok: false, message:'Producto No Encontrado', error: error.message || error})

    }

}

export async function createProducts(req,res) {

    try {
        
        const data = req.body
        const product = await productsModel.create(data);

        res.status(200).json({ok: true, message:'Producto Creado', data : product})

    } catch (error) {
        
        console.log(error)
        res.status(500).json({ok: false, message:'No Se Creo El Producto', error: error.message || error})

    }
    
}

export async function updateProducts(req,res) {
    
    try {
        
     const id = req.params.id   
     const data = req.body

     const product = await productsModel.findByIdAndUpdate(id,data,{new : true} )

     res.status(200).json({ok: true,message: 'Producto Actualizado', data: product})

    } catch (error) {
        
        console.log(error)
        res.status(500).json({ok: false, message : 'No Se Actualizo El Producto', error: error.message || error})

    }

}

export async function deleteProducts(req,res) {
    
    try {
        
        const id = req.params.id

        const product = await productsModel.findByIdAndDelete(id)

        res.status(200).json({ok:true, message:'Producto Eliminado', data: product})
        
    } catch (error) {
        
        console.log(error);
        res.status(500).json({ok: false, message: 'Producto No Eliminado',  error: error.message || error})

    }

}