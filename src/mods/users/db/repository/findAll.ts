import { UserDocument } from '../../db/_users.types.js';
import { UserModel } from '../../db/user.model.js';

export const findAll = async (): Promise<UserDocument[]> => await UserModel.find();
