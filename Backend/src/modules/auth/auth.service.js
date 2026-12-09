import bcrypt from 'bcryptjs';
import ApiError from '../../utils/ApiError.js';
import * as authRepository from './auth.repository.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function registerUser({ name, email, password}){
    name = typeof name === 'string' ? name.trim() : '';
    email = typeof email === 'string' ? email.trim().toLowerCase() : '';

    const errors = {};
    if (name.length < 2 || name.length > 50){
        errors.name = 'Name must be 2 to 5 characters';
    }
    if(!EMAIL_REGEX.test(email) || email.length> 255){
        errors.email = "Enter a valid email address";
    }
    if(typeof password !== 'string' || password.length<8 || password.length > 72){
        errors.password = 'Password must be 8 to 72 characters';
    }
    if( Object.keys(errors).length > 0){
        throw new ApiError (400, 'VALIDATION_ERROR', 'Invalid input', errors);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    try{
        const id = await authRepository.createUser({name, email, passwordHash});
        return { id, name, email, role: 'user'};
    }catch(err){
        if(err.code === 'ER_DUP_ENTRY'){
            throw new ApiError(409, 'EMAIL_TAKEN', 'An account with this email already exists');
        }
        throw err;
    }
}

