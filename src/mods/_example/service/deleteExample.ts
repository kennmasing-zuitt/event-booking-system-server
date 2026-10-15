import { NotFoundError } from '../../../shared/errors/AppError.js';
import { exampleRepository } from '../db/repository/index.js';

export const deleteExample = async (_id: string): Promise<boolean> => {
    const foundExample = await exampleRepository.findById(_id);
    if (!foundExample) throw new NotFoundError('Example not found');

    return exampleRepository.deleteExample(_id);
};
