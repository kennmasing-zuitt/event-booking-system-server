import { User } from "./_users.types";

export interface RegisterBody {
    name?: string;
    email?: string;
    password?: string;
}

export type RegisterResult =
    | { ok: true; user: User }
    | { ok: false; reason: "EMAIL_TAKEN" };
