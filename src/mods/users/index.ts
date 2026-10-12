import { AppModule } from "../../shared/shared.types.js";
import { usersRouter } from "./rest/users.routers.js";

export const usersModule: AppModule = {
    name: "users",
    basePath: "/api/users",
    router: usersRouter,
};
