import { z } from "zod";

// ─────────────────────────────────────────────
// Shared
// ─────────────────────────────────────────────

export const instructorSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  name: z.string(),
  phone_key: z.string().nullable(),
  phone: z.string().nullable(),
  full_phone: z.string(),
  image: z.string(), // may be empty string — not .url()
});

export const COURSE_FORMAT_VALUES = [
  "recorded",
  "private_live",
  "public_live",
  "onsite",
] as const;

export type CourseFormatType = (typeof COURSE_FORMAT_VALUES)[number];

// ─────────────────────────────────────────────
// Course List Item  (GET /courses)
// ─────────────────────────────────────────────

export const courseListItemSchema = z.object({
  id: z.number(),
  cover: z.string().url(),
  slug: z.string(),
  name: z.string(),
  is_favorite: z.boolean(),
  rating: z.number(), // API returns number, NOT string
  short_description: z.string(),
  what_learn: z.string(), // HTML string, NOT array
  level: z.string(),
  language: z.string(),
  is_popular: z.boolean(),
  is_trending: z.boolean(),
  price_data: z.object({
    price: z.number(),
    instead_of_price: z.number().nullable(),
    is_free: z.boolean(),
  }),
  enrollments_count: z.number(),
  category: z.string(), // plain string, not object
  sub_category: z.string(), // plain string, not object
  instructor: instructorSchema,
  created_at: z.string(),
  updated_at: z.string(),
});

// ─────────────────────────────────────────────
// Course Format  (inside CourseDetail.formats[])
// ─────────────────────────────────────────────

export const courseFormatSchema = z.object({
  id: z.number(), // ← this is the formatId used in /courses/format/:id
  format: z.enum(COURSE_FORMAT_VALUES),
  price: z.number(),
  instead_of_price: z.union([z.number(), z.string()]).nullable(),
  is_free: z.boolean(),
  is_enrolled: z.boolean().default(false),
  lectures_count: z.number(),
  attachments_count: z.number(),
  // Recorded only:
  videos_count: z.number().optional(),
  // Live formats (private_live / public_live / onsite):
  capacity: z.number().optional(),
  zoom_meetings_count: z.number().optional(),
  // OnSite only:
  location: z.string().optional(),
  physical_sessions_count: z.number().optional(),
});

// ─────────────────────────────────────────────
// Course Detail  (GET /courses/:slug)
// ─────────────────────────────────────────────

export const courseDetailSchema = z.object({
  id: z.number(),
  cover: z.string().url(),
  slug: z.string(),
  name: z.string(),
  is_favorite: z.boolean(),
  is_enrolled: z.boolean().default(false),
  rating: z.number(),
  short_description: z.string(),
  what_learn: z.union([z.string(), z.array(z.string())]), // HTML string or Array
  level: z.string(),
  language: z.string(),
  is_popular: z.boolean(),
  is_trending: z.boolean(),
  price_data: z.object({
    price: z.number(),
    instead_of_price: z.union([z.number(), z.string()]).nullable(),
    is_free: z.boolean(),
  }),
  enrollments_count: z.number(),
  category: z.string(),
  sub_category: z.string(),
  instructor: instructorSchema,
  formats: z.array(courseFormatSchema),
  reviews_data: z.array(z.number()), // percentages
  created_at: z.string(),
  updated_at: z.string(),
});

// ─────────────────────────────────────────────
// Course Format Detail  (GET /courses/format/:formatId)
// ─────────────────────────────────────────────

export const courseFormatDetailSchema = z.object({
  id: z.number(),
  format: z.enum(COURSE_FORMAT_VALUES),
  price: z.number(),
  instead_of_price: z.union([z.number(), z.string()]).nullable(),
  is_free: z.boolean(),
  is_enrolled: z.boolean().default(false),
  lectures_count: z.number(),
  attachments_count: z.number(),
  enrollments_count: z.number(),
  // Recorded:
  videos_count: z.number().optional(),
  // Live:
  capacity: z.number().optional(),
  zoom_meetings_count: z.number().optional(),
  // OnSite:
  location: z.string().optional(),
  physical_sessions_count: z.number().optional(),
  // Inherited course info:
  cover: z.string().url(),
  slug: z.string(),
  name: z.string(),
  is_favorite: z.boolean(),
  rating: z.number(),
  short_description: z.string(),
  what_learn: z.union([z.string(), z.array(z.string())]),
  level: z.string(),
  language: z.string(),
  duration: z.string(),
  is_popular: z.boolean(),
  is_trending: z.boolean(),
  category: z.string(),
  sub_category: z.string(),
  instructor: instructorSchema,
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

// ─────────────────────────────────────────────
// Lecture & Section  (GET /courses/format/sections/:formatId)
// ─────────────────────────────────────────────

export const assignmentSchema = z.object({
  id: z.number(),
  title: z.string(),
  questions_count: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const lectureSchema = z.object({
  id: z.number(),
  title: z.string(),
  delivery_mode: z.enum([
    "video",
    "attachment",
    "physical_session",
    "zoom_meeting",
  ]),
  is_preview: z.boolean(),
  video_url: z.string().nullable().optional(), // bunny.net embed URL or null
  zoom_meeting_url: z
    .object({
      join_url: z.string().nullable().optional(),
      start_at: z.string().nullable().optional(),
    })
    .nullable()
    .optional(),
  attachment_url: z.string().nullable().optional(),
  assignment: assignmentSchema.nullable(),
  duration: z.string().nullable().optional(),
  created_at: z.string(),
});

export const sectionSchema = z.object({
  id: z.number(),
  title: z.string(),
  course_format: z.enum(COURSE_FORMAT_VALUES),
  lectures_count: z.number(),
  lectures: z.array(lectureSchema),
});

// ─────────────────────────────────────────────
// Reviews  (GET /courses/reviews/:slug)
// ─────────────────────────────────────────────

export const reviewUserSchema = z.object({
  id: z.number(),
  name: z.string(),
  image: z.string(), // may be empty string
  email: z.string().optional(),
  phone_key: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  full_phone: z.string().optional(),
});

export const reviewSchema = z.object({
  id: z.number(),
  user: reviewUserSchema,
  rating: z.number().min(1).max(5),
  review: z.string(),
  created_at: z.string(),
});

// ─────────────────────────────────────────────
// Paginate Meta
// ─────────────────────────────────────────────

export const paginateMetaSchema = z.object({
  per_page: z.number(),
  current_page: z.number(),
  last_page: z.number(),
  total: z.number(),
});

export const enrollmentStatusSchema = z.object({
  is_enrolled: z.boolean(),
  is_applied: z.boolean().optional(),
  enrollment_id: z.number().nullable().optional(),
  progress: z.number().optional(),
});

// ─────────────────────────────────────────────
// Inferred Types
// ─────────────────────────────────────────────

export type Instructor = z.infer<typeof instructorSchema>;
export type CourseListItem = z.infer<typeof courseListItemSchema>;
export type CourseFormat = z.infer<typeof courseFormatSchema>;
export type CourseDetail = z.infer<typeof courseDetailSchema>;
export type CourseFormatDetail = z.infer<typeof courseFormatDetailSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type Lecture = z.infer<typeof lectureSchema>;
export type Assignment = z.infer<typeof assignmentSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type PaginateMeta = z.infer<typeof paginateMetaSchema>;
export type EnrollmentStatus = z.infer<typeof enrollmentStatusSchema>;

// ─────────────────────────────────────────────
// Filters (GET /courses query params)
// ─────────────────────────────────────────────

export const EDUCATION_STAGES = ["1", "2", "3", "4", "5", "6", "7"] as const;
export const LEVELS = ["beginner", "intermediate", "advanced"] as const;
export const LANGUAGES = ["ar", "en"] as const;

export interface CourseFilters {
  parent_id?: number | string;
  per_page?: number | string;
  page?: number | string;
  instructor_id?: string;
  category_id?: string;
  sub_category_id?: string;
  language?: (typeof LANGUAGES)[number];
  level?: (typeof LEVELS)[number];
  education_stage?: (typeof EDUCATION_STAGES)[number];
  is_trending?: boolean | string;
  is_popular?: boolean | string;
  name?: string;
  universities?: string[] | string;
  format?: CourseFormatType | string;
}

// ─────────────────────────────────────────────
// Checkout (POST /checkout)
// ─────────────────────────────────────────────

export const checkoutSchema = z.object({
  course_type_id: z.string(),
  coupon_id: z.string().optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
