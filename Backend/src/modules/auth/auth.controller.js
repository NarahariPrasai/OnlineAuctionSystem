import * as authService from './auth.service.js';
import { sendSuccess } from '../../utils/response.js';

export async function register(req, res){
    const user = await authService.registerUser(req.body);
    sendSuccess(res, user, 'Account created', 201);
}