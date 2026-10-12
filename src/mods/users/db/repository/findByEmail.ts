import { User } from "../../db/_users.types";
import { UserModel } from "../../db/user.model";
import { toUser } from "./utils/toUser";

export const findByEmail = async (email: string): Promise<User | null> => {
    const doc = await UserModel.findOne({
        email: email.toLowerCase(),
    }).lean();
    return doc ? toUser(doc) : null;
};
