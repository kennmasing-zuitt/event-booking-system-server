import { Router } from "express";
import { authController } from "./controller/index.js";

export const authRouter = Router();

authRouter.post("/register", authController.register);
