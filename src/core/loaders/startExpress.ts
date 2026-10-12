import express from "express";
import { logger } from "../logger";
import { createApp } from "./app";

export default function startExpress() {
    const app = createApp();

    app.listen("3000", () => {
        logger.info("Server listening on port 3000");
    });
}
