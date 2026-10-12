import express from "express";
import { mods } from "../../mods/index.js";

export function createApp() {
    const app = express();

    app.use(express.json());

    // Health check
    app.get("/health", (_req, res) => {
        res.json({ status: "ok" });
    });

    // REST routes from each module
    for (const mod of mods) {
        app.use(mod.basePath, mod.router);
    }

    return app;
}
