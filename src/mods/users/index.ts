import type { AppModule } from "../../shared/shared.types.js";
import { userRouter as userRouterV1 } from "./rest/v1/users.routers.js";

export const userModule: AppModule = {
    name: "users",
    basePath: "/users",
    routers: {
        v1: userRouterV1,
    },
};
