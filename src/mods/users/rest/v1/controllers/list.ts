import type { Request, Response } from 'express';
import { usersService } from '../../../service/index.js';

export const list = async (_req: Request, res: Response) => {
    const users = await usersService.list();
    res.json(users);
};
