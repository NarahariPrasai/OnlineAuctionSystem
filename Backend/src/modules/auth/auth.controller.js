import * as authService from './auth.service.js';
import { sendSuccess } from '../../utils/response.js';

export async function register(req, res){
    const user = await authService.registerUser(req.body ?? {});
    sendSuccess(res, user, 'Account created', 201);
}

export async function login(req, res){
    const result = await authService.loginUser(req.body ?? {});
    sendSuccess(res, result, 'Login Successful');
}

export async function me(req, res){
    sendSuccess(res, req.user, 'Current User');
}
