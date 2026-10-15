import bcrypt from 'bcryptjs';
import { usersService } from '../../users/service/index.js';
import { ConflictError } from '../../../shared/errors/AppError.js';

export const register = async (name: string, email: string, password: string) => {
    const alreadyExists = await usersService.findByEmail(email);
    if (alreadyExists) {
        throw new ConflictError('That email is already registered.');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    return usersService.create({
        name,
        email,
        password: passwordHash,
    });
};
