import type { Request, Response } from 'express';
import { exampleService } from '../../../service/index.js';

export const deleteExample = async (req: Request, res: Response) => {
    const { _id } = req.body;

    await exampleService.deleteExample(_id);

    res.status(204).json({ message: 'Deleted' });
};
