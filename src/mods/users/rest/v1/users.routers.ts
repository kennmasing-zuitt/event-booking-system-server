import { Router } from 'express';
import { userController } from './controllers/index.js';

export const userRouter = Router();

userRouter.get('/', userController.list);
