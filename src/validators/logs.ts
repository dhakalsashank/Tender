import { z } from 'zod';

export const CreateLogSchema = z.object({
  note: z.string().optional()
});

export type CreateLogInput = z.infer<typeof CreateLogSchema>;