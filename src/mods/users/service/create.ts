

import { CreateUserData, User } from "../db/_users.types";
import { usersRepository } from "../db/repository";

export const create = async (data: CreateUserData): Promise<User> => {
    return usersRepository.create({
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
    });
};
