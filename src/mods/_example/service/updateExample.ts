import { NotFoundError } from '../../../shared/errors/AppError.js';
import { Example, UpdateExampleData } from '../db/_example.types.js';
import { exampleRepository } from '../db/repository/index.js';

export const updateExample = async (data: UpdateExampleData): Promise<Example | null> => {
    const updatedExample = exampleRepository.updateExample({
        _id: data._id,
        firstName: data.firstName,
        lastName: data.lastName,
    });

    if (!updatedExample) throw new NotFoundError('Example not found');

    return updatedExample;
};
