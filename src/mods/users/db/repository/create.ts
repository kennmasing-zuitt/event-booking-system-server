import { CreateUserData, UserDocument } from '../../db/_users.types';
import { UserModel } from '../../db/user.model';

export const create = async (data: CreateUserData): Promise<UserDocument> =>
    await UserModel.create(data);
