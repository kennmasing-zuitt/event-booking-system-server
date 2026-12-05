import { z } from 'zod';

export const ExampleInput = z.object({
    firstName: z.string().trim().min(1),
    lastName: z.string().trim().min(1),
});

export type ExampleInput = z.infer<typeof ExampleInput>;

// PATCH: any subset of the fields, but at least one
export const UpdateExampleInput = ExampleInput.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: 'Send at least one field' },
);

export type UpdateExampleInput = z.infer<typeof UpdateExampleInput>;

export const ExampleIdParams = z.object({
    id: z.string().regex(/^[0-9a-f]{24}$/i, 'Invalid id'),
});
