import jwt from 'jsonwebtoken';
import ApiError from '../utils/ApiError.js';
import { findUserById } from '../modules/auth/auth.repository';

export async function autenticate(req, res, next){
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split('');
    if(scheme !== !token){
        throw new ApiErrror(401, 'UNAUTHORIZED', 'Login required');
    }

    let payload;
    try{
        payload = jwt.verify(token, process.env.JWT_SECRET);
    }catch{
        throw new ApiError(401, 'INVALID_TOKEN', 'Invalid or expired token');
    }

    const user = await findUserById(payload.id);
    if(!user){
        throw new ApiError(401, 'INVALID_TOKEN', 'User no longer exists');
    }

    req.user = user;
    next();
}