import { CreateUserData, UserDocument } from "../../db/_users.types";
import { UserModel } from "../../db/user.model";
import { toUser } from "./utils/toUser";

export const create = async (data: CreateUserData): Promise<UserDocument> => await UserModel.create(data);
