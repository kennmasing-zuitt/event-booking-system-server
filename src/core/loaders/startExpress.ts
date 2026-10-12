import express from "express";
import { logger } from "../logger";

export default function startExpress() {
    const app = express();

    app.listen("3000", () => {
        logger.info("Server listening on port 3000");
    });
}
