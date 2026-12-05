import type { Request, Response } from 'express';
import { exampleService } from '../../../service/index.js';

export const deleteExample = async (req: Request, res: Response) => {
    await exampleService.deleteExample(req.params.id as string);

    res.status(204).end();
};
