import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { usersService } from '../../users/service/index.js';
import { ConflictError } from '../../../shared/errors/AppError.js';

const emailTaken = () => new ConflictError('That email is already registered.', 'EMAIL_TAKEN');

// Another registration can insert the same email after our check: the unique index refuses it.
const isDuplicateEmail = (err: unknown) =>
    err instanceof mongoose.mongo.MongoServerError &&
    err.code === 11000 &&
    Object.hasOwn(err.keyPattern ?? {}, 'email');

export const register = async (name: string, email: string, password: string) => {
    const alreadyExists = await usersService.findByEmail(email);
    if (alreadyExists) {
        throw emailTaken();
    }

    const passwordHash = await bcrypt.hash(password, 10);
    try {
        return await usersService.create({
            name,
            email,
            password: passwordHash,
        });
    } catch (err) {
        if (isDuplicateEmail(err)) throw emailTaken();
        throw err;
    }
};
