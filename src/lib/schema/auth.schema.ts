import { z } from 'zod/v4';

export const loginSchema = z.object({
	username: z.email(),
	password: z.string().min(6).max(100)
});

export type LoginSchema = z.infer<typeof loginSchema>;
