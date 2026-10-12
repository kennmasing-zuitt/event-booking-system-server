import { create } from "./create";
import { findByEmail } from "./findByEmail";
import { list } from "./list";

export const usersService = {
    list,
    create,
    findByEmail,
};
