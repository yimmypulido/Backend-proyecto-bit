import express from 'express'
import { createProducts, deleteProducts, getOneProduct, getProducts, updateProducts } from '../controllers/products.controllers.js';
import { auth, authRole } from '../middlewares/auth.middlewares.js';


const productsRouter = express.Router();

productsRouter.get('/products', getProducts)
productsRouter.get('/products/:id', getOneProduct)
productsRouter.post('/products', auth, authRole, createProducts)
productsRouter.patch('/products/:id', auth, authRole, updateProducts)
productsRouter.delete('/products/:id', auth, authRole, deleteProducts)


export default productsRouter;