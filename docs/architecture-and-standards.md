# EdTech Platform — Architecture & Standards Reference

> **هذا الملف هو المرجع الذهبي (Single Source of Truth) للمشروع. يجب قراءته قبل كتابة أي سطر كود. أي انحراف عن هذه المعايير يُعدّ خطأً معمارياً.**

---

## 1. Tech Stack

| الطبقة       | التقنية                                | السبب                         | المرفوض                      |
| ------------ | -------------------------------------- | ----------------------------- | ---------------------------- |
| Framework    | Next.js 16 (App Router)                | SSR + ISR لـ SEO قوي          | Vite / CRA (Client-only)     |
| Styling      | Tailwind CSS v4 + Shadcn/ui + Radix UI | Accessibility + Headless      | MUI, Ant Design, CSS Modules |
| Server State | TanStack Query v5 (React Query)        | Caching + Background Fetching | `useEffect` للـ fetching     |
| Client State | Zustand                                | Global فقط (Theme, Sidebar)   | Redux (Overkill)             |
| Validation   | TypeScript (strict) + Zod              | Runtime Validation للبيانات   | —                            |
| Auth Tokens  | HttpOnly Cookies                       | أمان                          | localStorage                 |
| Forms        | React Hook Form + Zod Resolver         | —                             | —                            |
| i18n         | Next.js built-in i18n (`/[locale]/`)   | URL-based locale              | client-only i18n lib         |
| Video        | HLS Protocol                           | Streaming تعليمي              | روابط mp4 مباشرة             |
| Errors       | Sentry                                 | Production Monitoring         | —                            |
| Testing      | Vitest (Unit) + Playwright (E2E)       | —                             | —                            |
| Code Quality | ESLint + Prettier + Husky (pre-commit) | —                             | —                            |

---

## 2. Layered Architecture (Separation of Concerns)

```
API Response
    ↓
[Repository Layer]  →  fetch() + Next.js Cache tags
    ↓
[Adapter & Mapper Layer]  →  Zod validation + field mapping/normalization
    ↓
[Custom Hooks Layer]  →  TanStack Query (useQuery / useMutation)
    ↓
[UI Layer]  →  Dumb Components (props-only, no business logic)
```

### مسؤولية كل طبقة

#### Repository Layer (`features/*/api/*.repo.ts`)

- **مسؤوليتها الوحيدة:** استدعاء `fetch()` وإعادة البيانات الخام.
- تستفيد من `next: { tags: ['...'], revalidate: N }` لـ Caching.
- لا تُجري أي Validation أو Mapping.

#### Adapter & Mapper Layer (`features/*/models/*.adapter.ts`, `*.schema.ts`)

- **مسؤوليتها الوحيدة:** أخذ البيانات الخام وتمريرها عبر Zod Schema، ثم عمل Mapping للحقول.
- توحيد أسماء الحقول (مثل `snake_case` من API → `camelCase` في التطبيق).
- ترمي `ApiError` في حالة فشل الـ Validation.

#### Custom Hooks Layer (`features/*/hooks/*.ts`)

- **مسؤوليتها الوحيدة:** ربط الـ Repository بالـ Adapter عبر TanStack Query.
- تُدير حالة `isLoading`, `isError`, `data`.
- لا تحتوي على أي JSX.

#### UI Layer (`features/*/components/*.tsx`, `components/`)

- **مسؤوليتها الوحيدة:** استقبال البيانات الجاهزة عبر Props وعرضها.
- "Dumb Components" — لا تعرف من أين أتت البيانات.
- تستخدم `cva` لإدارة الـ Variants.

---

## 3. SOLID Principles & Design Patterns

### Open/Closed Principle — `cva`

```typescript
// ✅ صح: توسيع المكون بـ variants بدون تعديل الكود الداخلي
const buttonVariants = cva("base-styles", {
  variants: {
    intent: { primary: "...", secondary: "..." },
    size: { sm: "...", md: "...", lg: "..." },
  },
});
```

### Interface Segregation Principle

- تمرير البيانات الضرورية فقط لكل مكون. لا `...props` عشوائي.

### Dependency Inversion Principle

- المكونات تعتمد على Custom Hooks وليس على `fetch()` أو الـ API مباشرة.

### Compound Components Pattern

```typescript
// ✅ للمكونات المعقدة مثل Select, Dialog, Tabs
<Select.Root>
  <Select.Trigger />
  <Select.Content>
    <Select.Item />
  </Select.Content>
</Select.Root>
```

---

## 4. Global Error Handling

### `ApiError` Class (`core/api/api-error.ts`)

```typescript
class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public details?: unknown
  ) { ... }
}
```

### معالجة كودات الـ HTTP

| Status Code | الإجراء                                        |
| ----------- | ---------------------------------------------- |
| 400         | تمرير الـ Validation errors لـ React Hook Form |
| 401         | مسح الـ Cookie + Redirect لصفحة Login          |
| 403         | إظهار Toast "غير مصرح لك بهذا الإجراء"         |
| 404         | توجيه لصفحة `not-found.tsx`                    |
| 500         | إظهار رسالة عامة + تسجيل في Sentry             |

### ملفات Error Boundaries

- `src/app/global-error.tsx` — يمسك أخطاء الـ Root Layout
- `src/app/[locale]/error.tsx` — يمسك أخطاء الصفحات العادية
- `src/features/*/components/` — Error boundaries محلية للـ Features

---

## 5. URL State Management

- **القاعدة:** الـ URL هو الـ Single Source of Truth لأي فلاتر أو pagination.
- **الأداة:** Custom Hook `useFilteringParams` (أو مكتبة `nuqs`).
- **الهدف:** دعم Shareability (مشاركة الرابط مع الفلاتر)، وإتاحة Server-Side Fetching.

```typescript
// مثال على الاستخدام
const { filters, setFilter } = useFilteringParams({
  page: { type: "integer", defaultValue: 1 },
  category: { type: "string", defaultValue: "" },
});
```

---

## 6. Security & i18n

### Security Rules

- **Tokens:** HttpOnly Cookies **فقط**. `localStorage` ممنوع تماماً.
- **Sensitive Forms:** Server Actions عوضاً عن Client-side fetch مباشر.
- **Route Guard:** `middleware.ts` يحمي جميع المسارات المحمية.

### i18n Rules

- اللغات تكون في مسار الـ URL: `/en/about`, `/ar/about`.
- الـ Middleware يقرأ الـ Locale ويرسل Header `Accept-Language` لكل طلب API.
- **لغات المشروع:** العربية (ar) والإنجليزية (en).

---

## 7. SEO & Performance

### SEO

- حقن `JSON-LD Schema` من نوع `Course` في صفحات الكورسات.
- استخدام Next.js `generateMetadata()` لكل صفحة.
- استخدام `<Image>` من Next.js مع `priority` للصور فوق الـ Fold.

### Performance

- **Video:** HLS Protocol فقط. ممنوع روابط `.mp4` مباشرة.
- **Caching:** استخدام `next: { revalidate }` و `cache: 'force-cache'` في الـ Repository Layer.
- **ISR:** لصفحات الكورسات والمحتوى الثابت نسبياً.

---

## 8. Mandatory Folder Structure (Feature-Sliced Design)

```
src/
├── app/
│   ├── [locale]/
│   │   ├── (auth)/               # صفحات تسجيل الدخول والتسجيل
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── (dashboard)/          # لوحة التحكم والمسارات المحمية
│   │   │   └── dashboard/page.tsx
│   │   ├── (public)/             # الصفحات العامة
│   │   │   ├── courses/
│   │   │   └── about/
│   │   └── page.tsx              # الصفحة الرئيسية
│   ├── api/                      # API Routes (Server Actions handlers)
│   ├── global-error.tsx
│   └── layout.tsx                # Root Layout
│
├── core/
│   ├── api/
│   │   ├── api-client.ts         # fetch wrapper مركزي
│   │   └── api-error.ts          # ApiError class
│   ├── config/
│   │   └── env.ts                # Environment variables (validated with Zod)
│   ├── i18n/
│   │   ├── routing.ts
│   │   └── messages/             # en.json, ar.json
│   ├── store/
│   │   ├── ui.store.ts           # Theme, Sidebar state
│   │   └── index.ts
│   └── utils/
│       └── hooks/
│           └── useFilteringParams.ts
│
├── components/
│   ├── ui/                       # Shadcn/ui components (auto-generated)
│   ├── layouts/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Sidebar.tsx
│   └── shared/                   # مكونات مشتركة بين الـ Features
│       ├── LoadingSpinner.tsx
│       └── ErrorBoundary.tsx
│
├── features/
│   ├── auth/
│   │   ├── api/
│   │   │   └── auth.repo.ts
│   │   ├── models/
│   │   │   ├── auth.schema.ts    # Zod schemas
│   │   │   └── auth.adapter.ts   # Mapping functions
│   │   ├── hooks/
│   │   │   ├── useLogin.ts
│   │   │   └── useRegister.ts
│   │   └── components/
│   │       ├── LoginForm.tsx
│   │       └── RegisterForm.tsx
│   │
│   ├── courses/
│   │   ├── api/
│   │   │   └── courses.repo.ts
│   │   ├── models/
│   │   │   ├── course.schema.ts
│   │   │   └── course.adapter.ts
│   │   ├── hooks/
│   │   │   ├── useCourses.ts
│   │   │   └── useCourseDetail.ts
│   │   └── components/
│   │       ├── CourseCard.tsx
│   │       └── CourseList.tsx
│   │
│   └── checkout/
│       ├── api/
│       ├── models/
│       ├── hooks/
│       └── components/
│
├── types/
│   ├── api.types.ts              # أنواع مشتركة للـ API Responses
│   └── global.d.ts
│
└── middleware.ts                 # Route Guard + Locale Detection
```

---

## 9. Naming Conventions

| النوع      | الاتفاقية                   | مثال                |
| ---------- | --------------------------- | ------------------- |
| Components | PascalCase                  | `CourseCard.tsx`    |
| Hooks      | camelCase + use prefix      | `useCourses.ts`     |
| Schemas    | camelCase + .schema suffix  | `course.schema.ts`  |
| Adapters   | camelCase + .adapter suffix | `course.adapter.ts` |
| Repos      | camelCase + .repo suffix    | `courses.repo.ts`   |
| Stores     | camelCase + .store suffix   | `ui.store.ts`       |
| Types      | PascalCase + Types suffix   | `CourseTypes`       |
| Constants  | UPPER_SNAKE_CASE            | `API_BASE_URL`      |

---

## 10. Git & Code Quality

- **Commits:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`)
- **Pre-commit hooks (Husky):**
  - ESLint (no errors allowed)
  - Prettier (auto-format)
  - TypeScript type-check
- **Branch naming:** `feat/course-listing`, `fix/auth-token-refresh`

---

## 11. Environment Variables Template

```env
# API
NEXT_PUBLIC_API_BASE_URL=https://api.edtech.com/v1
API_SECRET_KEY=...

# Auth
AUTH_SECRET=...

# Sentry
SENTRY_DSN=...
NEXT_PUBLIC_SENTRY_DSN=...

# i18n
NEXT_PUBLIC_DEFAULT_LOCALE=ar
```

---

_آخر تحديث: 2026-02-22 | المسؤول: Tech Lead_
