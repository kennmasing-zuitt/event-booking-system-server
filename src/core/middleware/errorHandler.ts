// src/core/middleware/errorHandler.ts
import type { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { ZodError } from 'zod';
import { AppError } from '../../shared/errors/AppError.js';
import { logger } from '../logger.js';
import { env } from '../config/env.js';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
    if (err instanceof AppError) {
        res.status(err.status).json({
            error: {
                code: err.code,
                message: err.message,
                details: err.details,
            },
        });
        return;
    }

    if (err instanceof ZodError) {
        // The one place that builds the 422 body: validate() and controllers that parse input
        // themselves (e.g. the query) both throw the ZodError.
        res.status(422).json({
            error: { code: 'VALIDATION_ERROR', message: 'Invalid request', details: err.issues },
        });
        return;
    }

    if (err instanceof mongoose.Error.CastError) {
        res.status(400).json({ error: { code: 'INVALID_ID', message: 'Invalid ID' } });
        return;
    }

    logger.error('Unhandled Error', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json({
        error: {
            code: 'INTERNAL_ERROR',
            message: env.isProduction ? 'Something went wrong' : (err as Error).message,
        },
    });
}
