import { create } from './create.js';
import { findAll } from './findAll.js';
import { findByEmail } from './findByEmail.js';
import { setRoles } from './setRoles.js';

export const usersRepository = {
    create,
    findAll,
    findByEmail,
    setRoles,
};
