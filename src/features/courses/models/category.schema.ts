import { z } from "zod";

export const categorySchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z.string().url(),
});

export type Category = z.infer<typeof categorySchema>;

export const subCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z.string().url(),
});

export type SubCategory = z.infer<typeof subCategorySchema>;
