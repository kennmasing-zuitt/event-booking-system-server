import { AppModule } from "../shared/shared.types.js";
import { authModule } from "./auth/index.js";
import { usersModule } from "./users/index.js";

export const mods: AppModule[] = [authModule, usersModule];
