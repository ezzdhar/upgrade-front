# Deployment Documentation

هذا المجلد يحتوي على توثيق **إعدادات الرفع والبيئات** (Environments) للمشروع.

## البيئات

| البيئة      | الغرض                | الرابط               |
| ----------- | -------------------- | -------------------- |
| Development | التطوير المحلي       | `localhost:3000`     |
| Staging     | اختبار قبل الإنتاج   | `staging.edtech.com` |
| Production  | المستخدمين النهائيين | `edtech.com`         |

## Environment Variables

> **ملاحظة مهمة:** لا تضع أي Secrets حقيقية في هذا الملف. استخدم `.env.local` محلياً و Secret Manager على السيرفر.

### المتغيرات المطلوبة

```env
# ضروري في كل البيئات
NEXT_PUBLIC_API_BASE_URL=      # رابط الـ Backend API
NEXT_PUBLIC_DEFAULT_LOCALE=    # اللغة الافتراضية (ar)

# ضروري في الـ Server فقط (لا يبدأ بـ NEXT_PUBLIC_)
AUTH_SECRET=                   # سر تشفير الـ Session
API_SECRET_KEY=                # مفتاح التواصل بين الـ Services

# Sentry (اختياري في Development)
SENTRY_DSN=
NEXT_PUBLIC_SENTRY_DSN=
```

## CI/CD Pipeline (الخطة)

```yaml
# مراحل الـ Pipeline المخططة
1. Lint Check  →  pnpm lint
2. Type Check  →  pnpm tsc --noEmit
3. Unit Tests  →  pnpm vitest run
4. Build       →  pnpm build
5. E2E Tests   →  pnpm playwright test (على الـ Staging)
6. Deploy      →  Vercel / Docker
```

## ملاحظات مهمة

1. **Husky Pre-commit Hooks:** تمنع الـ Commit إذا فشل الـ Lint أو الـ Type Check.
2. **ISR Revalidation:** عند تحديث محتوى الكورسات، يجب استدعاء `revalidateTag()`.
3. **Cookies:** تأكد من إعداد `SameSite=Strict` و `Secure=true` في الـ Production.
