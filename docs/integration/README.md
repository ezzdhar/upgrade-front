# Integration Documentation (API Contracts)

هذا المجلد يحتوي على توثيق **كل نقاط الـ API** التي تتصل بها الواجهة مع الـ Backend.

## الهدف

- يكون هذا المجلد المرجع الأول عند الربط مع الـ Backend أو عند مراجعة الـ API.
- يساعد في بناء الـ Zod Schemas بشكل صحيح في الـ Adapter Layer.
- يضمن التوافق بين الـ Frontend والـ Backend ويُقلل الـ Integration bugs.

## هيكل ملف الـ Integration

````markdown
# API: [اسم الـ Domain / Module]

## Base URL

`/api/v1/[resource]`

## Endpoints

### GET /[resource]

**الوصف:** ...

**Query Params:**
| الاسم | النوع | إلزامي | الوصف |
|---|---|---|---|
| page | number | لا | رقم الصفحة |

**Response (200):**

```json
{
  "data": [...],
  "meta": { "total": 100, "page": 1 }
}
```
````

**Error Responses:**
| Code | الحالة |
|---|---|
| 401 | غير مُسجَّل دخول |

### POST /[resource]

**Request Body:**

```json
{
  "field": "value"
}
```

```

## الملفات المخططة

| الـ Domain | الملف | الحالة |
|---|---|---|
| Authentication | `auth-api.md` | 🔲 مخطط |
| Courses | `courses-api.md` | 🔲 مخطط |
| User Profile | `profile-api.md` | 🔲 مخطط |
| Checkout & Payments | `checkout-api.md` | 🔲 مخطط |
| Enrollment | `enrollment-api.md` | 🔲 مخطط |
```
