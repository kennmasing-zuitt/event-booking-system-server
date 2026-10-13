import express from "express";
import { mods } from "../../mods/index.js";
import { errorHandler } from "../middleware/errorHandler.js";

export function createApp() {
    const app = express();

    app.use(express.json());

    // Health check
    app.get("/health", (_req, res) => {
        res.json({ status: "ok" });
    });

    // REST routes from each module
    for (const mod of mods) {
        for (const [version, router] of Object.entries(mod.routers)) {
            app.use(`/api/${version}${mod.basePath}`, router);
        }
    }

    app.use(errorHandler);
    return app;
}
