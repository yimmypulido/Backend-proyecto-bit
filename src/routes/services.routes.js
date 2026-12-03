import express from 'express'
import { createServices, deleteServices, getOneService, getServices, updateServices } from '../controllers/services.controllers.js'
import { auth, authRole } from '../middlewares/auth.middlewares.js'

const servicesRouter = express.Router()


servicesRouter.get('/services', auth, authRole, getServices)
servicesRouter.get('/services/:id', getOneService)
servicesRouter.post('/services', auth, authRole, createServices)
servicesRouter.patch('/services/:id', auth, authRole, updateServices)
servicesRouter.delete('/services/:id', auth, authRole, deleteServices)




export default servicesRouter;