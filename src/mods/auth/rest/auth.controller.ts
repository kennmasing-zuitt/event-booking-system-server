import type { Request, Response } from "express";
import { authService } from "../service/auth.service";
import { RegisterBody } from "../db/_auth.types";

export const authController = {
    async register(req: Request<{}, {}, RegisterBody>, res: Response) {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            res.status(400).json({
                message: "Name, email and password are required.",
            });
            return;
        }

        const result = await authService.register(name, email, password);

        if (!result.ok) {
            res.status(409).json({
                message: "That email is already registered.",
            });
            return;
        }

        res.status(201).json({ message: "Registered! You can now log in." });
    },
};
