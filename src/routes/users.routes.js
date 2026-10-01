import express, { Router } from 'express'
import { createUsers, deleteUsers, getOneUsers, getUsers, loggedOut, login, updateUsers } from '../controllers/users.controllers.js';
import { auth } from '../middlewares/auth.middlewares.js';

const usersRouter = express.Router();

usersRouter.get('/users', getUsers);
usersRouter.get('/users/:id', getOneUsers);
usersRouter.post('/users', createUsers)
usersRouter.delete('/users/:id', auth, deleteUsers)
usersRouter.patch('/users/:id', auth, updateUsers)
usersRouter.post('/login', login)
usersRouter.post('/loggedOut', loggedOut)





export default usersRouter;