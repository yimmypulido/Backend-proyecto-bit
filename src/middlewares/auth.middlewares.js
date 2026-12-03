import jwt from 'jsonwebtoken';
import { env } from '../config/env.config.js';
import { usersModel } from '../models/users.models.js';

export async function auth(req, res, next) {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ok: false, msg: 'Inicia sesión.'});

    let id;
    try {
        id = jwt.verify(token, env.jwt).id;
    } catch {
        return res.status(401).json({ok: false, msg: 'La sesión ha caducado.'});
    }

    const user = await usersModel.findById(id).select('role').lean();
    if (!user) return res.status(401).json({ok: false, msg: 'La cuenta ya no existe.'});
    req.user = user;
    next();
}

export function authRole(req, res, next) {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ok: false, msg: 'Se requiere una cuenta de administrador.'});
    }
    next();
}
