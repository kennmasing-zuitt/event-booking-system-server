import { CreateUserData, User } from "../../db/_users.types";
import { UserModel } from "../../db/user.model";
import { toUser } from "./utils/toUser";

export const create = async (data: CreateUserData): Promise<User> => {
    const doc = await UserModel.create(data);
    return toUser(doc);
};
