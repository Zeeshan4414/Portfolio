import { z } from 'zod';
export const loginSchema = z.object({
  email: z.string({ required_error: 'Email is required' }).trim().email('Enter a valid email address').max(254, 'Email is too long'),
  password: z.string().min(1, 'Password is required').max(200),
}).strict();
