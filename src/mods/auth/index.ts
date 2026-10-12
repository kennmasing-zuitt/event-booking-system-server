import { AppModule } from "../../shared/shared.types.js";
import { authRouter as authRouterV1  } from "./rest/v1/auth.routes.js";

export const authModule: AppModule = {
    name: "auth",
    basePath: "/auth",
    routers: {
        v1: authRouterV1,
    },
};
