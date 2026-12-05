export class AppError extends Error {
    constructor(
        public status: number,
        public code: string,
        message: string,
        public details?: unknown,
    ) {
        super(message);
    }
}

export class NotFoundError extends AppError {
    constructor(message = 'Resource not found', details?: unknown) {
        super(404, 'NOT_FOUND', message, details);
    }
}

export class ConflictError extends AppError {
    constructor(message = 'Conflict', code = 'CONFLICT', details?: unknown) {
        super(409, code, message, details);
    }
}
