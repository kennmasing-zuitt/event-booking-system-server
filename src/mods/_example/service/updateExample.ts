import { NotFoundError } from '../../../shared/errors/AppError.js';
import { PublicExample, UpdateExampleData } from '../db/example.types.js';
import { exampleRepository } from '../db/repository/index.js';

export const updateExample = async (
    id: string,
    data: UpdateExampleData,
): Promise<PublicExample> => {
    const updatedExample = await exampleRepository.updateExample(id, data);

    if (!updatedExample) throw new NotFoundError('Example not found');

    return updatedExample;
};
