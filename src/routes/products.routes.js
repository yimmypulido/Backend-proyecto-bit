import express from 'express'
import { createProducts, deleteProducts, getOneProduct, getProducts, updateProducts } from '../controllers/products.controllers.js';


const productsRouter = express.Router();

productsRouter.get('/products', getProducts)
productsRouter.get('/products/:id', getOneProduct)
productsRouter.post('/products', createProducts)
productsRouter.patch('/products/:id', updateProducts)
productsRouter.delete('/products/:id', deleteProducts)


export default productsRouter;