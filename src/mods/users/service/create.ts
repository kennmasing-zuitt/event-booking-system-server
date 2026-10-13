import { CreateUserData, User } from '../db/_users.types.js';
import { usersRepository } from '../db/repository/index.js';

export const create = async (data: CreateUserData): Promise<User> => {
    return usersRepository.create({
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
    });
};
