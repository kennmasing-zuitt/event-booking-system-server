// src/core/middleware/validate.ts
import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";
import { AppError } from "../../shared/errors/AppError.js";

export const validate =
    (schema: ZodType, source: "body" | "params" | "query" = "body") =>
    (req: Request, _res: Response, next: NextFunction) => {
        const result = schema.safeParse(req[source]);
        if (!result.success) {
            throw new AppError(
                400,
                "VALIDATION_ERROR",
                "Invalid request",
                result.error.issues,
            );
        }
        if (source === "body") req.validatedData = result.data;
        next();
    };
