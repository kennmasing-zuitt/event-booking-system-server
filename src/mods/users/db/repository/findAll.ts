import { User } from "../../db/_users.types";
import { UserModel } from "../../db/user.model";
import { toUser } from "./utils/toUser";

export const findAll = async(): Promise<User[]> => {
    const docs = await UserModel.find().lean();
    return docs.map(toUser);
}