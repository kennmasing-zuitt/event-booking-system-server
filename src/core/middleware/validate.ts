// src/core/middleware/validate.ts
import type { Request, Response, NextFunction } from 'express';
import type { ZodType } from 'zod';

// Invalid input throws the ZodError; errorHandler answers it with 422 VALIDATION_ERROR.
export const validate =
    (schema: ZodType, source: 'body' | 'params' | 'query' = 'body') =>
    (req: Request, _res: Response, next: NextFunction) => {
        const result = schema.safeParse(req[source]);
        if (!result.success) throw result.error;
        if (source === 'body') req.validatedData = result.data;
        next();
    };
