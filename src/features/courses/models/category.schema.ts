import { z } from "zod";

export const subCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z.string().url(),
});

export type SubCategory = z.infer<typeof subCategorySchema>;

export const categorySchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z.string().url(),
  sub_categories: z.array(subCategorySchema).optional(),
});

export type Category = z.infer<typeof categorySchema>;
