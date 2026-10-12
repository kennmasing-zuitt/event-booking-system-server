import { User, UserRole } from "../../../db/_users.types";

export const toUser = (doc: {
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