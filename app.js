import express from 'express'
import { env } from './src/config/env.config.js';
import { connectedDB } from './src/config/db.config.js';
import productsRouter from './src/routes/products.routes.js';
import servicesRouter from './src/routes/services.routes.js';
import usersRouter from './src/routes/users.routes.js';
import cookieParser from 'cookie-parser';

const app = express();


// app.get('/', (req,res) =>{

//     res.status(200).json({ok:true, message: 'Server Funcionando'})

// })

connectedDB();

app.use(express.json());
app.use(cookieParser())
app.use(productsRouter);
app.use(servicesRouter);
app.use(usersRouter);


// http://localhost:3000/
app.listen(env.port, ()=>{

    console.log('Server Corriendo En Puerto 3000 ')

})