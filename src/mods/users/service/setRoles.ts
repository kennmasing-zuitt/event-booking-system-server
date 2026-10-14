import { RoleKey } from '../db/_users.enum.js';
import { usersRepository } from '../db/repository/index.js';

export const setRoles = async (id: string, roles: RoleKey[]) => {
    return usersRepository.setRoles(id, roles);
};
