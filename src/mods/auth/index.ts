import { AppModule } from "../../shared/shared.types.js";
import { authRouter } from "./rest/auth.routes.js";

export const authModule: AppModule = {
    name: "auth",
    basePath: "/api/auth",
    router: authRouter,
};
