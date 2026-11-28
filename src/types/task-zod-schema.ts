import { z } from 'zod';

// creating the schema to validate the form 
// using zod
export const schema = z.object({
  titleValue: z.string().min(1, "Input is required"),
});
