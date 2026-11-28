import { z } from 'zod';

// creating the schema to validate the form 
// using zod
export const schema = z.object({
  titleValue: z.string().min(1, "Input is required"),
});

// validation for cases where the id is required
export const schemaWithId = z.object({
  idValue: z.string().min(1, "Input is required"),
  titleValue: z.string().min(1, "Input is required"),
});
