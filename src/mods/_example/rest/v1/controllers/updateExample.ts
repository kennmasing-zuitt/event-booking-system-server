import type { Request, Response } from 'express';
import { exampleService } from '../../../service/index.js';

export const updateExample = async (req: Request, res: Response) => {
    const { _id, firstName, lastName } = req.body;

    const example = await exampleService.updateExample({
        _id,
        firstName,
        lastName,
    });

    res.status(200).json({ message: 'Updated', doc: example });
};
