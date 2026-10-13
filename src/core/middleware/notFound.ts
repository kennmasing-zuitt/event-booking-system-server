import type { Request, Response } from 'express';
import { requestContext } from '../requestContext.js';

export function notFound(req: Request, res: Response) {
    res.status(404).json({
        error: {
            code: 'NOT_FOUND',
            message: `Route ${req.method} ${req.originalUrl} not found`,
            requestId: requestContext.getStore()?.requestId,
        },
    });
}
