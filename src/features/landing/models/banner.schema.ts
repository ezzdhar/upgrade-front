import { z } from "zod";

export const bannerSchema = z.object({
  name: z.string(),
  description: z.string(),
  image: z.string().url(),
  course_slug: z.string().nullable(),
});

export type Banner = z.infer<typeof bannerSchema>;

export interface BannerListResponse {
  data: Banner[];
  paginate: {
    per_page: number;
    current_page: number;
    last_page: number;
    total: number;
  };
}
