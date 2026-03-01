# Testing Documentation

هذا المجلد يحتوي على توثيق **استراتيجيات الاختبار** لكل Feature في المنصة.

## مستويات الاختبار

### 1. Unit Tests — Vitest

- **ماذا نختبر:** الـ Adapters، الـ Hooks (بدون UI)، الـ Utility Functions.
- **موقع الملفات:** بجانب الملف نفسه بـ suffix `.test.ts`.
- **أمر التشغيل:** `pnpm vitest`

### 2. Integration Tests — Vitest + Testing Library

- **ماذا نختبر:** المكونات مع الـ Hooks معاً.
- **أمر التشغيل:** `pnpm vitest --coverage`

### 3. End-to-End Tests — Playwright

- **ماذا نختبر:** User journeys كاملة (Login → Browse → Checkout).
- **موقع الملفات:** `e2e/` في جذر المشروع.
- **أمر التشغيل:** `pnpm playwright test`

## قواعد الاختبار

1. كل **Adapter** يجب أن يكون له Unit Test يغطي:
   - البيانات الصحيحة من الـ API.
   - البيانات الناقصة أو الخاطئة (Zod should throw).
2. كل **Custom Hook** يجب أن يكون له Integration Test.
3. كل **User Journey** رئيسية يجب أن يكون لها E2E Test.

## الملفات المخططة

| الميزة                    | الملف                 | الحالة  |
| ------------------------- | --------------------- | ------- |
| Auth Testing Strategy     | `auth-testing.md`     | 🔲 مخطط |
| Courses Testing Strategy  | `courses-testing.md`  | 🔲 مخطط |
| Checkout Testing Strategy | `checkout-testing.md` | 🔲 مخطط |
