import { CreateUserData, User, UserRole } from "./_users.types";
import { UserModel } from "./user.model";

const toUser = (doc: {
    _id: unknown;
    name: string;
    email: string;
    roles: UserRole[];
}): User => ({
    id: String(doc._id),
    name: doc.name,
    email: doc.email,
    roles: doc.roles,
});

export const usersRepository = {
    async findAll(): Promise<User[]> {
        const docs = await UserModel.find().lean();
        return docs.map(toUser);
    },

    async findByEmail(email: string): Promise<User | null> {
        const doc = await UserModel.findOne({
            email: email.toLowerCase(),
        }).lean();
        return doc ? toUser(doc) : null;
    },

    async create(data: CreateUserData): Promise<User> {
        const doc = await UserModel.create(data);
        return toUser(doc);
    },
};
