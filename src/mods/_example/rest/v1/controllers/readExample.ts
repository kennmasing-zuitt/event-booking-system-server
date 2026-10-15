import type { Request, Response } from 'express';
import { exampleService } from '../../../service/index.js';
import { PaginationSchema } from '../../../../../shared/pagination.js';

export const readExample = async (req: Request, res: Response) => {
    const pagination = PaginationSchema.parse(req.query);

    const paginatedUsers = await exampleService.readExample(pagination);
    res.json(paginatedUsers);
};
