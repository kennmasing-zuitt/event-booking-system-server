import type { Request, Response } from 'express';
import { exampleService } from '../../../service/index.js';

export const readExampleById = async (req: Request, res: Response) => {
    const doc = await exampleService.readExampleById(req.params.id as string);

    res.json({ doc });
};
