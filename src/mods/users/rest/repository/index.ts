import { create } from "./create.js";
import { findAll } from "./findAll.js";
import { findByEmail } from "./findByEmail.js";

export const usersRepository = {
    create,
    findAll,
    findByEmail,
};
