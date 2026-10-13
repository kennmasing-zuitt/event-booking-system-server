import type { Request, Response } from "express";
import { authService } from "../../../service";
import { RegisterInput } from "../../../../users/db/zod/auth.zod";

export const register = async (
    req: Request<{}, {}, RegisterInput>,
    res: Response,
) => {
    const { name, email, password } = req.validatedData as RegisterInput;

    const result = await authService.register(name, email, password);

    if (!result.ok) {
        res.status(409).json({
            message: "That email is already registered.",
        });
        return;
    }

    res.status(201).json({ message: "Registered! You can now log in." });
};
