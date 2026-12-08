# masar-aja

موقع **مسار أجا** — وكالة تسويق متكاملة (Next.js).

## التشغيل محلياً

```bash
npm install
npm run dev
```

الافتراضي: [http://localhost:3000](http://localhost:3000) — في المشروع غالباً `npm run dev -- -p 3005`.

## البناء

```bash
npm run build
npm start
```
## إرسال رسائل «تواصل معنا» (Resend)

النموذج يرسل إلى `app/api/contact/route.js` ثم إلى Resend، ولا يحتاج أي حزمة إضافية.
المتغيرات المطلوبة على السيرفر موضحة في `.env.example`:

| المتغير | القيمة |
| --- | --- |
| `RESEND_API_KEY` | مفتاح من resend.com (صلاحية Sending access) |
| `CONTACT_TO_EMAIL` | البريد الذي تصله الطلبات، مثل `info@masaraja.com` |
| `CONTACT_FROM_EMAIL` | مرسل على دومين موثّق في Resend، مثل `forms@masaraja.com` |
| `NEXT_PUBLIC_SITE_URL` | (اختياري) رابط الموقع النهائي، مثل `https://masaraja.com` |

بعد إضافة المتغيرات أعد البناء `npm run build` ثم `npm start`، أو أعد النشر على الاستضافة.
