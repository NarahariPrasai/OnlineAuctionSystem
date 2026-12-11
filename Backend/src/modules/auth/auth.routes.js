import { Router } from 'express';
import {authenticate} from '../../middleware/auth.js';
import {register, login} from './auth.controller.js';
import { register, login, me } from './auth.controller.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, me);

export default router;