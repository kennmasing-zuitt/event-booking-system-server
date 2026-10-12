import { Router } from "express";
import { userController } from "./controllers/index.js";

export const usersRouter = Router();

usersRouter.get("/", userController.list);
