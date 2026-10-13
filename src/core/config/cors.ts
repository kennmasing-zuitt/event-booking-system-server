import type { CorsOptions } from "cors";
import { env } from "./env";

export const corsOptions: CorsOptions = {
    origin(origin, callback) {
        // Allow tools with no Origin header (curl, Postman, server-to-server)
        if (!origin || env.CORS_ORIGINS.includes(origin)) callback(null, true);
        else callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "apollo-require-preflight",
    ],
    exposedHeaders: ["RateLimit", "RateLimit-Policy", "Retry-After"],
    maxAge: 600,
};
