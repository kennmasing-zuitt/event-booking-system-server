import type { Request, Response } from 'express';
import { exampleService } from '../../../service/index.js';
import { UpdateExampleInput } from '../dto/example.dto.js';

export const updateExample = async (req: Request, res: Response) => {
    const doc = await exampleService.updateExample(
        req.params.id as string,
        req.validatedData as UpdateExampleInput,
    );

    res.status(200).json({ message: 'Updated', doc });
};
