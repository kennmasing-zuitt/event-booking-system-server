import { Router } from 'express';
import { authController } from './controller/index.js';
import { validate } from '../../../../core/middleware/validate.js';
import { RegisterInput } from '../../../users/db/zod/auth.zod.js';

export const authRouter = Router();

authRouter.post('/register', validate(RegisterInput), authController.register);
