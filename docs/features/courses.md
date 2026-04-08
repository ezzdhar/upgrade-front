# Feature: Courses Module

> **آخر تحديث:** 2026-03-29
> **المسؤول:** Frontend Team
> **الحالة العامة:** 🟢 Done — Phase 1 ✅ Phase 2 ✅ Phase 3 ✅

---

## الهدف (Goal)

عرض قائمة الكورسات المتاحة مع فلترة وبحث، وتفاصيل كل كورس بأنواعه الأربعة (Recorded / OnSite / Private Live / Public Live)، مع تجربة مختلفة حسب حالة المستخدم (Visitor / Enrolled).

---

## المستخدمون المستهدفون (Target Users)

| المستخدم | الوصول |
|---------|--------|
| **Visitor (غير مسجل)** | يشوف قائمة الكورسات + تفاصيل كورس + أسعار، لكن مينفعش يشتري |
| **Logged in — Not Enrolled** | نفس الـ Visitor + زر "Enroll Now" يوديه للـ Checkout |
| **Applied (Private Live only)** | يشوف `ApplicationStatusAlert` — الطلب قيد المراجعة |
| **Enrolled** | وصول كامل للمحتوى + progress bar + curriculum |

---

## الصفحات والمسارات (Routes)

| المسار | النوع | الوصف | الحالة |
|--------|--------|--------|--------|
| `/[locale]/courses` | Public | قائمة الكورسات مع فلاتر وبحث | ✅ UI جاهز |
| `/[locale]/courses/[slug]` | Public | نظرة عامة على الكورس + كل أنواعه | ⚠️ UI جاهز / API ناقص |
| `/[locale]/courses/[slug]/recorded` | Public + Auth | تفاصيل الـ Recorded course | ⚠️ UI جاهز / API ناقص |
| `/[locale]/courses/[slug]/onsite` | Public + Auth | تفاصيل الـ OnSite course | ⚠️ UI جاهز / API ناقص |
| `/[locale]/courses/[slug]/private-live` | Public + Auth | تفاصيل الـ Private Live (3 states) | ⚠️ UI جاهز / API ناقص |
| `/[locale]/courses/[slug]/public-live` | Public + Auth | تفاصيل الـ Public Live | ⚠️ UI جاهز / API ناقص |

> **ملاحظة:** الـ URL parameter هو `slug` (string) وليس `id` (number). الـ API بيستقبل الـ slug مباشرة.

---

## API Endpoints

### Base URL
```
https://upgradecp.com/api/v1
```

### Headers المطلوبة دايماً
```
Accept: application/json
lang: ar | en
Authorization: Bearer {{token}}   ← optional للـ public endpoints
```

---

### 1. `GET /courses` — قائمة الكورسات

```
GET /courses?parent_id=2&per_page=20&page=1
```

#### Query Parameters (Filters)

| Parameter | Type | Values / Notes | الحالة في الكود |
|-----------|------|----------------|----------------|
| `parent_id` | `number` | ثابت `= 2` دايماً | ❌ مش بيتبعت |
| `per_page` | `number` | default: 20 | ✅ موجود |
| `page` | `number` | default: 1 | ✅ موجود |
| `instructor_id` | `string` | instructor ID | ⚠️ في الـ interface بس مش في الـ sidebar |
| `category_id` | `string` | category ID | ✅ موجود |
| `sub_category_id` | `string` | sub-category ID | ⚠️ hook موجود بس filter sidebar مش عارضاه |
| `language` | `"ar" \| "en"` | enum | ✅ في الـ interface |
| `level` | `"beginner" \| "intermediate" \| "advanced"` | enum | ✅ موجود |
| `education_stage` | `"1" \| "2" \| "3" \| "4" \| "5" \| "6" \| "7"` | enum كأرقام strings | ❌ مش في الـ sidebar |
| `is_trending` | `boolean` | true / false | ✅ في الـ interface |
| `is_popular` | `boolean` | true / false | ✅ في الـ interface |
| `name` | `string` | search term | ✅ موجود |
| `universities` | `string[]` | array of university IDs | ✅ في الـ interface |
| `format` | `"recorded" \| "onsite" \| "private_live" \| "public_live"` | enum | ✅ في الـ interface |

#### Response Shape

```typescript
{
  success: boolean;
  status: number;
  message: string;
  data: CourseListItem[];
  paginate: {
    per_page: number;
    current_page: number;
    last_page: number;
    total: number;
  } | null;
}
```

#### `CourseListItem` (بيانات كل كورس في القائمة)

```typescript
interface CourseListItem {
  id: number;
  cover: string;       // URL
  slug: string;        // ← هو الـ unique identifier للروابط
  name: string;
  rating: number;      // ← ملاحظة: الـ API بيرجع number مش string
  short_description: string;
  what_learn: string;  // ← HTML string مش array!
  level: string;
  language: string;
  is_popular: boolean;
  is_trending: boolean;
  is_favorite: boolean;
  price_data: {
    price: number;
    instead_of_price: number | null;
    is_free: boolean;
  };
  enrollments_count: number;
  category: string;      // ← اسم الكاتيجوري مباشرة (مش object)
  sub_category: string;  // ← اسم الـ sub-category مباشرة
  instructor: {
    id: number;
    email: string;
    name: string;
    phone_key: string | null;
    phone: string | null;
    full_phone: string;
    image: string;       // URL
  };
  created_at: string;  // ISO date
  updated_at: string;  // ISO date
}
```

> **⚠️ تناقض مع الـ Schema الحالي:**
> - `rating` → الكود الحالي: `z.string()` | الـ API الفعلي: `number`
> - `what_learn` → الكود الحالي: `z.array(z.string())` | الـ API الفعلي: HTML string
> - `category` / `sub_category` → الكود الحالي: غير موجودين | الـ API الفعلي: موجودين كـ strings
> - `is_favorite` → الكود الحالي: غير موجود | الـ API الفعلي: موجود
> - `price_data.is_free` → الكود الحالي: غير موجود | الـ API الفعلي: موجود

---

### 2. `GET /courses/:slug` — تفاصيل كورس

```
GET /courses/adar-almsharyaa-alahtrafy-pmp
```

#### Response — `CourseDetail`

```typescript
interface CourseDetail {
  id: number;
  cover: string;
  slug: string;
  name: string;
  is_favorite: boolean;
  rating: number;
  short_description: string;
  what_learn: string;           // HTML string
  level: string;
  language: string;
  is_popular: boolean;
  is_trending: boolean;
  price_data: {
    price: number;
    instead_of_price: number | null;
    is_free: boolean;
  };
  enrollments_count: number;
  category: string;
  sub_category: string;
  instructor: InstructorType;
  formats: CourseFormat[];      // ← كل أنواع الكورس المتاحة
  reviews_data: number[];       // ← [5star%, 4star%, 3star%, 2star%, 1star%] — array of 5 numbers
  created_at: string;
  updated_at: string;
}

type CourseFormatType = "recorded" | "private_live" | "public_live" | "onsite";

interface CourseFormat {
  id: number;                   // ← format ID — هو اللي بيتبعت لـ /courses/format/:id
  format: CourseFormatType;
  price: number;
  instead_of_price: number | null;
  is_free: boolean;
  lectures_count: number;
  // Recorded only:
  videos_count?: number;
  // Live formats (private_live / public_live / onsite):
  capacity?: number;
  zoom_meetings_count?: number;
  // OnSite only:
  location?: string;
  physical_sessions_count?: number;
  // All:
  attachments_count: number;
}
```

> **كيفية الاستخدام:**
> - صفحة `/courses/[slug]` تعمل fetch بالـ slug
> - بتاخد الـ `formats[]` وتعرض الـ Learning Modes cards
> - كل card فيها `format.id` وهو اللي بيتبعت لـ endpoint التفاصيل التالي

---

### 3. `GET /courses/format/:formatId` — تفاصيل format محدد

```
GET /courses/format/32      ← onsite  (format ID)
GET /courses/format/29      ← recorded
GET /courses/format/31      ← private_live
GET /courses/format/30      ← public_live
```

يرجع نفس بيانات الكورس + تفاصيل الـ format + `enrollments_count`:

```typescript
interface CourseFormatDetail extends Omit<CourseDetail, 'formats' | 'reviews_data'> {
  format: CourseFormatType;
  price: number;
  instead_of_price: number | null;
  is_free: boolean;
  lectures_count: number;
  enrollments_count: number;
  // Recorded:
  videos_count?: number;
  // Live:
  capacity?: number;
  zoom_meetings_count?: number;
  // OnSite:
  location?: string;
  physical_sessions_count?: number;
  // All:
  attachments_count: number;
}
```

> **متى بنستخدمه؟**
> - صفحة `/courses/[slug]/recorded` تعمل fetch بـ `formatId = 29`
> - صفحة `/courses/[slug]/onsite` تعمل fetch بـ `formatId = 32`
> - وهكذا... — الـ formatId بيجي من الـ `CourseDetail.formats[]`

---

### 4. `GET /courses/format/sections/:formatId` — السكاشن والمحاضرات

```
GET /courses/format/sections/29?per_page=20&page=1
```

#### Response

```typescript
interface Section {
  id: number;
  title: string;
  course_format: CourseFormatType;
  lectures_count: number;
  lectures: Lecture[];
}

type LectureDeliveryMode = "video" | "attachment";

interface Lecture {
  id: number;
  title: string;
  delivery_mode: LectureDeliveryMode;
  is_preview: boolean;
  // Video lectures:
  video_url: string | null;   // ← HLS embed URL (bunny.net) أو null لو مش enrolled
  // Attachment lectures:
  attachment_url?: string | null;
  // Quiz lectures:
  assignment: {
    id: number;
    title: string;
    questions_count: number;
    created_at: string;
    updated_at: string;
  } | null;
  created_at: string;
}
```

> **ملاحظة مهمة على الـ `video_url`:**
> - لو `is_preview: true` → بيرجع الـ URL حتى من غير auth
> - لو `is_preview: false` والسيوزر مش enrolled → بيرجع `null`
> - لو enrolled → بيرجع embed URL من bunny.net (HLS)

---

### 5. `GET /courses/reviews/:slug` — التقييمات

```
GET /courses/reviews/adar-almsharyaa-alahtrafy-pmp?per_page=10&page=1
```

#### Response

```typescript
interface Review {
  id: number;
  user: {
    id: number;
    email: string;
    name: string;
    phone_key: string | null;
    phone: string | null;
    full_phone: string;
    image: string;   // URL or empty string
  };
  rating: number;      // 1-5
  review: string;
  created_at: string;
}
```

> **ملاحظة:** `user.image` ممكن يكون empty string `""` — لازم الـ UI يعمل fallback بـ avatar placeholder.

---

### 6. `POST /courses/add/review` — إضافة تقييم *(Auth Required)*

```
POST /courses/add/review
Content-Type: multipart/form-data
Authorization: Bearer {{token}}
```

#### Request Body (FormData)

```typescript
{
  course_slug: string;   // slug الكورس
  rating: number;        // 1-5
  review: string;        // نص التقييم
}
```

---

### 7. `GET /courses/assignment/questions/:assignmentId` — أسئلة الكويز *(Auth Required)*

```
GET /courses/assignment/questions/257?per_page=10&page=1
Authorization: Bearer {{token}}
```

#### Response

```typescript
interface QuizQuestion {
  id: number;
  question: string;
  option_1: string;
  option_2: string;
  option_3: string;
  option_4: string;
  answer: "option_1" | "option_2" | "option_3" | "option_4";
}
```

> **⚠️ ملاحظة أمنية:** الـ `answer` بترجع في الـ response — هذا قرار backend، لكن يجب **عدم عرضه في الـ UI** قبل الإجابة.

---

### 8. `POST /courses/assignment/submit` — تسليم الكويز *(Auth Required)*

```
POST /courses/assignment/submit
Content-Type: multipart/form-data
Authorization: Bearer {{token}}
```

#### Request Body (FormData)

```typescript
{
  assignment: number;   // assignment ID
  answers: {
    question_id: number;
    answer: "option_1" | "option_2" | "option_3" | "option_4";
  }[];
}
```

#### Response

```typescript
{
  total_questions: number;
  correct_answers: number;
  incorrect_answers: number;
}
```

> **📝 ملاحظة:** Endpoints 7 و 8 (Assignment/Quiz) مش هيتنفذوا في الـ Courses module الحالي — هيتعملوا في module مستقل لاحقاً.

---

## Zod Schemas المطلوبة

### `course.schema.ts` — التحديثات المطلوبة

```typescript
// ✅ موجود — يحتاج تحديث
export const instructorSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  name: z.string(),
  phone_key: z.string().nullable(),
  phone: z.string().nullable(),
  full_phone: z.string(),
  image: z.string(),   // ← مش .url() لأن ممكن يكون empty string
});

// ✅ موجود — يحتاج تصحيح جوهري
export const courseListItemSchema = z.object({
  id: z.number(),
  cover: z.string().url(),
  slug: z.string(),
  name: z.string(),
  is_favorite: z.boolean(),              // ← [NEW]
  rating: z.number(),                    // ← كان string — صحّح لـ number
  short_description: z.string(),
  what_learn: z.string(),               // ← كان array — صحّح لـ HTML string
  level: z.string(),
  language: z.string(),
  is_popular: z.boolean(),
  is_trending: z.boolean(),
  price_data: z.object({
    price: z.number(),
    instead_of_price: z.number().nullable(),
    is_free: z.boolean(),               // ← [NEW]
  }),
  enrollments_count: z.number(),
  category: z.string(),                 // ← [NEW]
  sub_category: z.string(),            // ← [NEW]
  instructor: instructorSchema,
  created_at: z.string(),
  updated_at: z.string(),
});

// ❌ جديد — CourseFormat schema
export const courseFormatSchema = z.object({
  id: z.number(),
  format: z.enum(["recorded", "private_live", "public_live", "onsite"]),
  price: z.number(),
  instead_of_price: z.number().nullable(),
  is_free: z.boolean(),
  lectures_count: z.number(),
  attachments_count: z.number(),
  // Recorded only:
  videos_count: z.number().optional(),
  // Live:
  capacity: z.number().optional(),
  zoom_meetings_count: z.number().optional(),
  // OnSite:
  location: z.string().optional(),
  physical_sessions_count: z.number().optional(),
});

// ❌ جديد — CourseDetail schema (صفحة التفاصيل)
export const courseDetailSchema = z.object({
  id: z.number(),
  cover: z.string().url(),
  slug: z.string(),
  name: z.string(),
  is_favorite: z.boolean(),
  rating: z.number(),
  short_description: z.string(),
  what_learn: z.string(),               // HTML string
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
  category: z.string(),
  sub_category: z.string(),
  instructor: instructorSchema,
  formats: z.array(courseFormatSchema),
  reviews_data: z.array(z.number()).length(5), // [5s%, 4s%, 3s%, 2s%, 1s%]
  created_at: z.string(),
  updated_at: z.string(),
});

// ❌ جديد — Section & Lecture schemas
export const lectureSchema = z.object({
  id: z.number(),
  title: z.string(),
  delivery_mode: z.enum(["video", "attachment"]),
  is_preview: z.boolean(),
  video_url: z.string().nullable().optional(),
  attachment_url: z.string().nullable().optional(),
  assignment: z.object({
    id: z.number(),
    title: z.string(),
    questions_count: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
  }).nullable(),
  created_at: z.string(),
});

export const sectionSchema = z.object({
  id: z.number(),
  title: z.string(),
  course_format: z.enum(["recorded", "private_live", "public_live", "onsite"]),
  lectures_count: z.number(),
  lectures: z.array(lectureSchema),
});

// ❌ جديد — Review schema
export const reviewSchema = z.object({
  id: z.number(),
  user: z.object({
    id: z.number(),
    name: z.string(),
    image: z.string(),  // empty string possible
  }),
  rating: z.number().min(1).max(5),
  review: z.string(),
  created_at: z.string(),
});

// Types
export type CourseListItem = z.infer<typeof courseListItemSchema>;
export type CourseDetail = z.infer<typeof courseDetailSchema>;
export type CourseFormat = z.infer<typeof courseFormatSchema>;
export type CourseFormatType = "recorded" | "private_live" | "public_live" | "onsite";
export type Section = z.infer<typeof sectionSchema>;
export type Lecture = z.infer<typeof lectureSchema>;
export type Review = z.infer<typeof reviewSchema>;
```

---

### `CourseFilters` Interface — التحديثات المطلوبة

```typescript
export interface CourseFilters {
  parent_id?: number;          // ← [NEW] — ثابت = 2 دايماً
  per_page?: number;
  page?: number;
  instructor_id?: string;
  category_id?: string;
  sub_category_id?: string;
  language?: "ar" | "en";
  level?: "beginner" | "intermediate" | "advanced";
  education_stage?: "1" | "2" | "3" | "4" | "5" | "6" | "7";  // ← [FIXED] كان string عام
  is_trending?: boolean;
  is_popular?: boolean;
  name?: string;
  universities?: string[];
  format?: "recorded" | "onsite" | "private_live" | "public_live";  // ← [FIXED] كان "onsite" | "recorded"
}
```

---

## Repository Layer — التحديثات المطلوبة

### `course.repo.ts` — الإضافات

```typescript
// ❌ ناقص — يضاف على getCourses الموجود
getCourseBySlug: async (slug: string): Promise<CourseDetail>

// ❌ ناقص — جديد
getCourseFormat: async (formatId: number): Promise<CourseFormatDetail>

// ❌ ناقص — جديد
getCourseSections: async (
  formatId: number,
  params?: { page?: number; per_page?: number }
): Promise<{ sections: Section[]; paginate: PaginateMeta }>

// ❌ ناقص — جديد
getCourseReviews: async (
  slug: string,
  params?: { page?: number; per_page?: number }
): Promise<{ reviews: Review[]; paginate: PaginateMeta }>

// ❌ ناقص — جديد
addReview: async (payload: {
  course_slug: string;
  rating: number;
  review: string;
}): Promise<void>
```

---

## Hooks Layer — التحديثات المطلوبة

```typescript
// ✅ موجود — يحتاج fix (parent_id ناقص + types مش متحدثة)
useCourses(filters: CourseFilters)

// ❌ ناقص
useCourseDetail(slug: string)    // → GET /courses/:slug

// ❌ ناقص
useCourseFormat(formatId: number)  // → GET /courses/format/:formatId

// ❌ ناقص
useCourseSections(formatId: number, params?)  // → GET /courses/format/sections/:formatId

// ❌ ناقص
useCourseReviews(slug: string, params?)       // → GET /courses/reviews/:slug

// ❌ ناقص
useAddReview()   // → POST /courses/add/review (useMutation)

// ✅ موجود — OK
useCategories(params?)
useSubCategories(params)
```

---

## مكونات الواجهة (UI Components)

### صفحة القائمة `/courses`

| المكون | يستخدم | الحالة |
|--------|--------|--------|
| `CoursesHero` | static | ✅ جاهز |
| `CoursesSearchHeader` | URL params | ✅ جاهز |
| `CoursesFilterSideBar` | `useCategories` | ⚠️ Sub-categories ناقصة |
| `CoursesGrid` | `useCourses` | ✅ متربط — يحتاج fix الـ `parent_id` |
| Pagination | — | ❌ مش موجود (placeholder فارغ) |

### صفحة التفاصيل `/courses/[slug]`

| المكون | يستخدم | الحالة |
|--------|--------|--------|
| `CourseDetailsHero` | `useCourseDetail` | ❌ hardcoded |
| `CourseDescription` | `useCourseDetail` | ❌ hardcoded |
| `LearningModes` | `useCourseDetail.formats[]` | ❌ hardcoded |
| `ExploreMoreCourses` | `useCourses` | ❌ mock data |

### صفحة Recorded `/courses/[slug]/recorded`

| المكون | يستخدم | الحالة |
|--------|--------|--------|
| `CourseVideoPlayer` | `useCourseFormat.video_url` (intro) | ❌ hardcoded poster |
| `CourseDetailsHero` | `useCourseFormat` | ❌ hardcoded |
| `CourseDescription` | `useCourseFormat` | ❌ hardcoded |
| `CourseCurriculum` | `useCourseSections` | ❌ MODULES_DATA hardcoded |
| `InstructorProfile` | `useCourseFormat.instructor` | ❌ hardcoded |
| `StudentFeedback` | `useCourseReviews` | ❌ hardcoded |
| `EnrollmentSidebar` | `useCourseFormat` (price, stats) | ❌ hardcoded |
| `EnrolledSidebar` | auth context + `useCourseFormat` | ❌ hardcoded |
| `ExploreMoreCourses` | `useCourses` (related) | ❌ mock data |
| isEnrolled state | `useAuth` + enrollment check | ❌ dev button فقط |

### صفحات OnSite / Private Live / Public Live

| المكون | يستخدم | الحالة |
|--------|--------|--------|
| Hero | `useCourseFormat` | ❌ hardcoded |
| `CourseDescription` | `useCourseFormat` | ❌ hardcoded |
| `CourseCurriculum` | `useCourseSections` | ❌ hardcoded |
| `InstructorProfile` | `useCourseFormat.instructor` | ❌ hardcoded |
| `StudentFeedback` | `useCourseReviews` | ❌ hardcoded |
| `EnrollmentSidebar` | `useCourseFormat` (price, capacity) | ❌ hardcoded |
| `SeatsAvailability` | `useCourseFormat.capacity / enrollments_count` | ❌ hardcoded |
| `LocationMap` | `useCourseFormat.location` (onsite) | ❌ placeholder |
| `ApplicationStatusAlert` | auth / application status | ❌ hardcoded |
| isEnrolled/isApplied | auth context | ❌ dev button فقط |

---

## حالة الـ State

| نوع الـ State | الأداة | البيانات |
|------------|--------|---------|
| Filters (category, level, etc.) | **URL params** (single source of truth) | `category_id`, `level`, `name`, `page` |
| Course list data | **TanStack Query** | `useCourses` |
| Course detail data | **TanStack Query** | `useCourseDetail`, `useCourseFormat` |
| Sections/Curriculum | **TanStack Query** | `useCourseSections` |
| Reviews | **TanStack Query** | `useCourseReviews` |
| isEnrolled / isApplied | **Auth Context** (Zustand or TanStack Query) | يجي من الـ user profile أو enrollment endpoint |
| Theme, Sidebar | **Zustand** | موجود بالفعل |

---

## خطة التنفيذ (Implementation Plan)

### ✅ Phase 1 — Critical *(مكتملة 2026-03-29)*

| # | المهمة | الملف | الحالة |
|---|--------|-------|--------|
| 1 | تصحيح `courseListItemSchema` (rating→number, what_learn→string) | `course.schema.ts` | ✅ |
| 2 | إضافة `courseDetailSchema` + `courseFormatSchema` + `sectionSchema` + `reviewSchema` | `course.schema.ts` | ✅ |
| 3 | إضافة `getCourseBySlug` في الـ repo | `course.repo.ts` | ✅ |
| 4 | إضافة `getCourseFormat` + `getCourseSections` + `getCourseReviews` في الـ repo | `course.repo.ts` | ✅ |
| 5 | إنشاء `useCourseDetail` hook | `hooks/useCourseDetail.ts` | ✅ |
| 6 | إنشاء `useCourseFormat` hook | `hooks/useCourseFormat.ts` | ✅ |
| 7 | إنشاء `useCourseSections` hook | `hooks/useCourseSections.ts` | ✅ |
| 8 | إنشاء `useCourseReviews` + `useAddReview` | `hooks/useCourseReviews.ts` | ✅ |
| 9 | تمرير `slug` من الـ page params لكل المكونات | `courses/[slug]/*/page.tsx` | ✅ |
| 10 | تربيط `CourseDetailsHero` بالـ `useCourseDetail` | `CourseDetailsHero.tsx` | ✅ |

### ✅ Phase 2 — Important *(مكتملة 2026-03-29)*

| # | المهمة | الملف | الحالة |
|---|--------|-------|--------|
| 11 | تربيط `LearningModes` بـ `formats[]` — real prices + navigate | `LearningModes.tsx` | ✅ |
| 12 | تربيط `CourseCurriculum` بـ `useCourseSections` — real sections | `CourseCurriculum.tsx` | ✅ |
| 13 | تربيط `EnrollmentSidebar` بـ price/stats/discount% | `EnrollmentSidebar.tsx` | ✅ |
| 14 | تربيط `StudentFeedback` بـ `useCourseReviews` — real reviews + bars | `StudentFeedback.tsx` | ✅ |
| 15 | تربيط `InstructorProfile` بـ instructor prop + avatar fallback | `InstructorProfile.tsx` | ✅ |
| 16 | استبدال الـ `isEnrolled` dev button بـ `// TODO: auth` | كل صفحات التفاصيل | ✅ |
| 17 | تربيط `ExploreMoreCourses` بـ `useCourses` بدل mock data | `ExploreMoreCourses.tsx` | ✅ |
| 18 | إضافة `parent_id: 2` تلقائياً في الـ repo | `course.repo.ts` | ✅ |
| — | `CourseVideoPlayer` → **iframe** للـ HLS bunny.net + locked state | `CourseVideoPlayer.tsx` | ✅ |
| — | `CourseDescription` → `dangerouslySetInnerHTML` لـ what_learn HTML | `CourseDescription.tsx` | ✅ |
| — | `SeatsAvailability` → real capacity + color-coded bar + location | `SeatsAvailability.tsx` | ✅ |

---

### 🔲 Phase 3 — Enhancements & SEO *(Backlog)*

> هذه المهام هي الخطوات التالية بعد الانتهاء من تربيط الـ Auth module.

#### UX & Filters

| # | المهمة | الملف | الأولوية |
|---|--------|-------|----------|
| 1 | إضافة Pagination Component في صفحة `/courses` | `courses/page.tsx` | 🟡 Medium |
| 2 | إظهار Sub-categories في الـ Filter Sidebar | `CoursesFilterSideBar.tsx` | 🟡 Medium |
| 3 | إصلاح Active Filter Badge — عرض اسم الـ category مش الـ ID | `CoursesSearchHeader.tsx` | 🟡 Medium |
| 4 | إضافة Review Form (star picker + text) بعد `useAddReview` | ملف جديد | 🟢 Low |

#### Auth Integration *(يتوقف على Auth Module)*

| # | المهمة | الملف | الأولوية |
|---|--------|-------|----------|
| 5 | ربط `isEnrolled` بـ auth context حقيقي | كل صفحات التفاصيل | 🔴 High |
| 6 | ربط `isApplied` لـ Private Live — `ApplicationStatusAlert` | `private-live/page.tsx` | 🔴 High |
| 7 | `EnrolledSidebar` — ربط بـ enrollment/progress API | جديد | 🔴 High |

#### SEO

| # | المهمة | الملف | الأولوية |
|---|--------|-------|----------|
| 8 | `generateMetadata()` لكل صفحات الكورسات | كل صفحات التفاصيل | 🟡 Medium |
| 9 | JSON-LD Course Schema | كل صفحات التفاصيل | 🟢 Low |

#### Security

| # | المهمة | الملف | الأولوية |
|---|--------|-------|----------|
| 10 | إضافة `dompurify` sanitization لـ `what_learn` HTML | `CourseDescription.tsx` | 🟢 Low |

---

## ملاحظات تقنية مهمة

### 1. `what_learn` هو HTML وليس Array
الـ API بيرجع HTML string كامل (مثل `<ul><li>...</li></ul>`). لازم نستخدم `dangerouslySetInnerHTML` مع sanitization أو نحوله بـ parser.

```typescript
// ✅ الطريقة الصح
<div dangerouslySetInnerHTML={{ __html: course.what_learn }} />
// أو
import DOMPurify from 'dompurify';
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(course.what_learn) }} />
```

### 2. `reviews_data` هو Array of 5 numbers
```typescript
reviews_data: [5star_pct, 4star_pct, 3star_pct, 2star_pct, 1star_pct]
// مثال: [0, 0, 60, 40, 0] → 60% three stars, 40% four stars
```

### 3. Video URLs من bunny.net (HLS)
الـ `video_url` في الـ lectures بيبقى embed URL من bunny.net — لازم يتشغل في `<iframe>` مش في `<video>` tag.

```
https://iframe.mediadelivery.net/embed/:libraryId/:videoId
```

### 4. `private_live` vs `public_live` naming
الـ URL هو `/private-live` و `/public-live` (بالـ hyphen) لكن الـ API بيبعت `private_live` و `public_live` (بالـ underscore). لازم الـ mapping يكون واضح.

### 5. الـ slug هو الـ identifier
كل الـ links بتاخد الـ `slug` مش الـ `id`:
```
/courses/adar-almsharyaa-alahtrafy-pmp/recorded
```

---

## ملفات مرتبطة

- **Architecture:** `docs/architecture-and-standards.md`
- **Feature Directory:** `src/features/courses/`
- **Pages Directory:** `src/app/[locale]/(public)/courses/`
- **Analysis Report:** (محلياً في الـ brain)
