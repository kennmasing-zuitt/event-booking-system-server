import type { Request, Response } from "express";
import { usersService } from "../service/users.service";

export const usersController = {
    async list(_req: Request, res: Response) {
        const users = await usersService.list();
        res.json(users);
    },
};
