import { User } from '../db/_users.types.js';
import { usersRepository } from '../db/repository/index.js';

export const list = async (): Promise<User[]> => {
    return usersRepository.findAll();
};
