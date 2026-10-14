import type { Response } from 'express';
import { authService } from '../../../service/index.js';
import { RegisterInput } from '../../../../users/db/zod/auth.zod.js';
import { BodyRequest } from '../../../../../shared/types/http.types.js';

export const register = async (req: BodyRequest<RegisterInput>, res: Response) => {
    const { name, email, password } = req.validatedData as RegisterInput;

    const result = await authService.register(name, email, password);

    if (!result.ok) {
        res.status(409).json({
            error: { code: result.reason, message: 'That email is already registered.' },
        });
        return;
    }

    res.status(201).json({ message: 'Registered! You can now log in.' });
};
