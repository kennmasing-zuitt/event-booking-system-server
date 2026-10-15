import { z } from 'zod';

export const ExampleInput = z.object({
    firstName: z.string().trim().min(1),
    lastName: z.string().trim().min(1),
});

export type ExampleInput = z.infer<typeof ExampleInput>;
