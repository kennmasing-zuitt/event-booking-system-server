import { User } from '../db/_users.types';
import { usersRepository } from '../db/repository';

export const findByEmail = async (email: string): Promise<User | null> => {
    return usersRepository.findByEmail(email);
};
