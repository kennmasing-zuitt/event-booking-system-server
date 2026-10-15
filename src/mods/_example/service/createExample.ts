import { CreateExampleData, Example } from '../db/_example.types.js';
import { exampleRepository } from '../db/repository/index.js';

export const createExample = async (data: CreateExampleData): Promise<Example | null> => {
    return exampleRepository.createExample({
        firstName: data.firstName,
        lastName: data.lastName,
    });
};
