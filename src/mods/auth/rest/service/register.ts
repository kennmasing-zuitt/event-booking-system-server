import bcrypt from "bcryptjs";
import { usersService } from "../../../users/rest/service/index.js";
import { RegisterResult } from "../../db/_auth.types.js";

export const register = async (
    name: string,
    email: string,
    password: string,
): Promise<RegisterResult> => {
    const alreadyExists = await usersService.findByEmail(email);
    if (alreadyExists) return { ok: false, reason: "EMAIL_TAKEN" };

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await usersService.create({
        name,
        email,
        password: passwordHash,
    });

    return { ok: true, user };
};
