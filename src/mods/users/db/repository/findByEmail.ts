import { UserDocument } from '../../db/_users.types';
import { UserModel } from '../../db/user.model';

export const findByEmail = async (email: string): Promise<UserDocument | null> => {
    const doc = await UserModel.findOne({
        email: email.toLowerCase(),
    });
    return doc ? doc : null;
};
