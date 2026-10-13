import { create } from './create.js';
import { findByEmail } from './findByEmail.js';
import { list } from './list.js';

export const usersService = {
    list,
    create,
    findByEmail,
};
