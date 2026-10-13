import { cleanEnv, port, str } from "envalid";
import { commaList, mongoUri } from "./utils/validators";

export const env = cleanEnv(process.env, {
    NODE_ENV: str({
        choices: ["development", "prod", "test"],
        default: "development",
    }),
    PORT: port({ default: 3000 }),
    JWT_SECRET: str({ devDefault: "dev-only-secret-change-me-0123456789" }),
    LOG_LEVEL: str({
        choices: ["error", "warn", "info", "http", "verbose", "debug", "silly"],
        default: "info",
        devDefault: "debug",
    }),
    MONGO_URI: mongoUri({
        devDefault: "mongodb://localhost:27017/health-tracker",
    }),
    CORS_ORIGINS: commaList({ devDefault: ["http://localhost:4000"] }),
});
