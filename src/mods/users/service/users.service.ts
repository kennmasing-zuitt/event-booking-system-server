import { CreateUserData, User } from "../db/_users.types";
import { usersRepository } from "../db/users.repository";

export const usersService = {
    list(): Promise<User[]> {
        return usersRepository.findAll();
    },

    findByEmail(email: string): Promise<User | null> {
        return usersRepository.findByEmail(email);
    },

    create(data: CreateUserData): Promise<User> {
        return usersRepository.create({
            name: data.name.trim(),
            email: data.email.trim().toLowerCase(),
            password: data.password,
        });
    },
};
