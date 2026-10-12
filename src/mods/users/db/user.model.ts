import { InferSchemaType, model, Schema } from "mongoose";
import { ROLE_KEY_VALUES, RoleKey } from "./_users.enum";

const UserRoleSchema = new Schema({
    key: {
        type: String,
        required: true,
        enum: ROLE_KEY_VALUES,
        default: RoleKey.user,
    },
});

const UserSchema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: { type: String, required: true, select: false },
        roles: {
            type: [UserRoleSchema],
            default: () => [{ key: RoleKey.user }],
        },
    },
    {
        collection: "User",
        timestamps: true,
    },
);

export type UserSchemaType = InferSchemaType<typeof UserSchema>;
export const UserModel = model("User", UserSchema);
