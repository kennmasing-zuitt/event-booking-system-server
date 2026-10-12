import { Router } from "express";
import { usersController } from "./users.controllers";

export const usersRouter = Router();

usersRouter.get("/", usersController.list);
