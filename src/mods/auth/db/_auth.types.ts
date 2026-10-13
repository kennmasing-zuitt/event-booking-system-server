import { UserDocument } from "../../users/db/_users.types";

export type RegisterResult =
    | { ok: true; user: UserDocument }
    | { ok: false; reason: "EMAIL_TAKEN" };
