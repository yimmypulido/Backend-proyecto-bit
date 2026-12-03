import express, { Router } from 'express'
import { createUsers, deleteUsers, getOneUsers, getSession, getUsers, loggedOut, login, updateUsers } from '../controllers/users.controllers.js';
import { auth, authRole } from '../middlewares/auth.middlewares.js';

const usersRouter = express.Router();

usersRouter.get('/users', auth, authRole, getUsers);
usersRouter.get('/users/:id', auth, authRole, getOneUsers);
usersRouter.post('/users', createUsers)
usersRouter.delete('/users/:id', auth, authRole, deleteUsers)
usersRouter.patch('/users/:id', auth, authRole, updateUsers)
usersRouter.post('/login', login)
usersRouter.get('/session', auth, getSession)
usersRouter.post('/loggedOut', loggedOut)





export default usersRouter;