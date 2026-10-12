import { User } from "../db/_users.types";
import { usersRepository } from "../db/repository";

export const list = async (): Promise<User[]> => {
    return usersRepository.findAll();
};
