import { UserDocument } from '../../db/_users.types';
import { UserModel } from '../../db/user.model';

export const findAll = async (): Promise<UserDocument[]> => await UserModel.find();
