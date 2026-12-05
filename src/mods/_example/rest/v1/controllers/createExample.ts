import type { Response } from 'express';

import { BodyRequest } from '../../../../../shared/types/http.types.js';
import { exampleService } from '../../../service/index.js';
import { ExampleInput } from '../dto/example.dto.js';

export const createExample = async (req: BodyRequest<ExampleInput>, res: Response) => {
    const { firstName, lastName } = req.validatedData as ExampleInput;
    const doc = await exampleService.createExample({ firstName, lastName });

    res.status(201).json({ message: 'Created', doc });
};
