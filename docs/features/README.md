# Features Documentation

هذا المجلد يحتوي على توثيق تفصيلي لكل **Feature** كبيرة في المنصة.

## القاعدة

**قبل البدء في بناء أي Feature أو صفحة رئيسية، يجب إنشاء ملف Markdown هنا أولاً.**

## هيكل ملف الـ Feature

```markdown
# Feature: [اسم الميزة]

## الهدف (Goal)

وصف موجز لما تفعله هذه الميزة وقيمتها للمستخدم.

## المستخدمون المستهدفون (Target Users)

- الطالب
- المدرس
- الأدمن

## الصفحات والمسارات (Routes)

| المسار              | النوع  | الوصف          |
| ------------------- | ------ | -------------- |
| `/[locale]/courses` | Public | قائمة الكورسات |

## مكونات الواجهة (UI Components)

قائمة بالمكونات المخطط بناؤها.

## متطلبات الـ API (API Requirements)

يُشير لملف التوثيق المقابل في `docs/integration/`.

## حالة الـ State

ما الذي يُدار في الـ URL، وما الذي يُدار في Zustand، وما الذي يُدار في TanStack Query.

## خطة الاختبار (Test Plan)

يُشير لملف التوثيق المقابل في `docs/testing/`.
```

## الميزات المخططة

| الميزة                  | الملف                     | الحالة  |
| ----------------------- | ------------------------- | ------- |
| Auth (Login / Register) | `auth.md`                 | 🔲 مخطط |
| Courses Listing         | `courses-listing.md`      | 🔲 مخطط |
| Course Detail & Player  | `course-detail.md`        | 🔲 مخطط |
| Checkout & Payment      | `checkout.md`             | 🔲 مخطط |
| Student Dashboard       | `student-dashboard.md`    | 🔲 مخطط |
| Instructor Dashboard    | `instructor-dashboard.md` | 🔲 مخطط |
