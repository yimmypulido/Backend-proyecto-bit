import express from 'express'
import { env } from './src/config/env.config.js';
import { connectedDB } from './src/config/db.config.js';
import productsRouter from './src/routes/products.routes.js';
import servicesRouter from './src/routes/services.routes.js';
import usersRouter from './src/routes/users.routes.js';
import cookieParser from 'cookie-parser'
import path from 'path'
import cors from 'cors'
import { fileURLToPath } from 'url'

const app = express();

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

connectedDB();

app.use(express.json());
app.use(cors ({origin: ['http://localhost:4200'], credentials: true}))
app.use(cookieParser())
app.use(express.static(path.join(__dirname)))
app.use('/api', productsRouter, servicesRouter, usersRouter);
app.use(productsRouter, servicesRouter, usersRouter);

app.get('/health', (req, res) => {
    res.status(200).json({ ok: true, message: 'Server Funcionando' })
})

app.listen(env.port, ()=>{
    console.log(`Server Corriendo En Puerto ${env.port}`)
})