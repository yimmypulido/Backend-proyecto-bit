import express from 'express'
import { createServices, deleteServices, getOneService, getServices, updateServices } from '../controllers/services.controllers.js'

const servicesRouter = express.Router()


servicesRouter.get('/services', getServices)
servicesRouter.get('/services/:id', getOneService)
servicesRouter.post('/services', createServices)
servicesRouter.patch('/services/:id', updateServices)
servicesRouter.delete('/services/:id', deleteServices)




export default servicesRouter;