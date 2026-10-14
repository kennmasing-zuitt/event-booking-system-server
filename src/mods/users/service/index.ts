import { create } from './create.js';
import { findByEmail } from './findByEmail.js';
import { list } from './list.js';
import { setRoles } from './setRoles.js';

export const usersService = {
    list,
    create,
    findByEmail,
    setRoles,
};
