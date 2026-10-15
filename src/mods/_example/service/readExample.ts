import { Paginated, Pagination } from '../../../shared/pagination.js';
import { PublicExample } from '../db/_example.types.js';
import { exampleRepository } from '../db/repository/index.js';

export const readExample = async (pagination: Pagination): Promise<Paginated<PublicExample>> => {
    return exampleRepository.readExample(pagination);
};
