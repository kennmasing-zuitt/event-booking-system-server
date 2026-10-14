import type { Request, Response } from 'express';
import { usersService } from '../../../service/index.js';
import { PaginationSchema } from '../../../../../shared/pagination.js';

export const list = async (req: Request, res: Response) => {
    const pagination = PaginationSchema.parse(req.query);

    const paginatedUsers = await usersService.list(pagination);
    res.json(paginatedUsers);
};
