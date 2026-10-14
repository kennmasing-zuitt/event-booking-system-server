import { Router } from 'express';
import { authController } from './controller/index.js';
import { validate } from '../../../../core/middleware/validate.js';
import { RegisterInput } from '../../../users/db/zod/auth.zod.js';
import { authLimiter } from '../../../../core/middleware/rateLimit.js';
import { AUTH_PATHS } from '../routes/paths.js';

export const authRouter = Router();

authRouter.post(AUTH_PATHS.register, authLimiter, validate(RegisterInput), authController.register);
