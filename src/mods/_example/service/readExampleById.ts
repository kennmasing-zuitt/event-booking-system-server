import { NotFoundError } from '../../../shared/errors/AppError.js';
import { PublicExample } from '../db/example.types.js';
import { exampleRepository } from '../db/repository/index.js';

export const readExampleById = async (id: string): Promise<PublicExample> => {
    const example = await exampleRepository.findById(id);
    if (!example) throw new NotFoundError('Example not found');

    return example;
};
