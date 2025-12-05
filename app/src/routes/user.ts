import { Router, Request, Response } from 'express';
import { auth } from '../middlewares/auth'
import { validation } from '../middlewares/validation'
import { loginSchema, registerSchema } from '../models/user/user-schema'
import { login, register, current } from '../controllers/user.controller'


const router = Router();

router.post('/login', loginSchema, validation, login);
router.post('/register', registerSchema, validation, register);
router.get('/current', auth, current);


export default router;
