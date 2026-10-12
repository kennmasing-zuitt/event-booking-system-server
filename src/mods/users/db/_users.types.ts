import { Types } from "mongoose";
import { RoleKey } from "./_users.enum";

export interface UserRole {
    _id: Types.ObjectId;
    key: RoleKey;
}

export interface User {
    id: string;
    name: string;
    email: string;
    roles?: UserRole[];
}

export interface CreateUserData {
    name: string;
    email: string;
    password: string; // already hashed by the service
}
