// استقبال رسائل نموذج «تواصل معنا» وإرسالها إلى بريد مسار أجا عبر Resend (REST مباشرة، بدون أي حزمة إضافية).
//
// متغيرات البيئة المطلوبة على السيرفر (انظر .env.example):
//   RESEND_API_KEY      مفتاح Resend (يبدأ بـ re_)
//   CONTACT_TO_EMAIL    البريد الذي تصله الطلبات، ويقبل أكثر من بريد مفصولة بفاصلة
//   CONTACT_FROM_EMAIL  عنوان المرسل على دومين موثّق في Resend، مثل forms@masaraja.com
// اختياري:
//   CONTACT_FROM_NAME   اسم المرسل الظاهر (الافتراضي: مسار أجا — طلبات المشاريع)

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX = { name: 100, phone: 40, email: 160, company: 120, plan: 60, needs: 600, msg: 4000 };
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5; // رسائل لكل عنوان IP في كل نافذة
const hits = new Map(); // ملاحظة: الذاكرة محلية لكل نسخة سيرفر، وتكفي كخط دفاع أول

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const oneLine = (s) => s.replace(/[\r\n]+/g, ' ');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return list.length > LIMIT;
}

function sameOrigin(req) {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    const o = new URL(origin).host;
    const h = req.headers.get('x-forwarded-host') || req.headers.get('host');
    return !h || o === h;
  } catch {
    return false;
  }
}

function render(d, meta) {
  const rows = [
    ['الاسم', d.name],
    ['الجوال', d.phone || '—'],
    ['البريد', d.email || '—'],
    ['الشركة', d.company || '—'],
    ['الباقة', d.plan || '—'],
    ['الاحتياج', d.needs || '—'],
  ];
  const html = `<!doctype html><html lang="ar" dir="rtl"><body style="margin:0;padding:24px;background:#f2f8f8;font-family:Tahoma,Arial,sans-serif;color:#032444">
<div style="max-width:620px;margin:0 auto;background:#fff;border-radius:20px;overflow:hidden;border:1px solid #dcebea">
  <div style="background:#032444;color:#fff;padding:22px 28px"><div style="font-size:13px;opacity:.7">مسار أجا</div><div style="font-size:20px;font-weight:700;margin-top:4px">طلب مشروع جديد من الموقع</div></div>
  <table role="presentation" style="width:100%;border-collapse:collapse;margin:8px 0">
    ${rows.map(([k, v]) => `<tr><td style="padding:12px 28px;width:110px;color:#6b7f90;font-size:13px;vertical-align:top;border-bottom:1px solid #eef4f4">${k}</td><td style="padding:12px 28px 12px 0;font-size:15px;font-weight:600;border-bottom:1px solid #eef4f4">${esc(v)}</td></tr>`).join('')}
  </table>
  <div style="padding:8px 28px 26px"><div style="color:#6b7f90;font-size:13px;margin-bottom:8px">تفاصيل المشروع</div>
    <div style="background:#f2f8f8;border-radius:14px;padding:16px 18px;font-size:15px;line-height:1.9;white-space:pre-wrap">${esc(d.msg)}</div>
    ${d.email ? `<a href="mailto:${esc(d.email)}" style="display:inline-block;margin-top:18px;background:#18ada9;color:#fff;text-decoration:none;padding:12px 24px;border-radius:999px;font-weight:700;font-size:14px">رد على ${esc(d.name)}</a>` : ''}
  </div>
  <div style="padding:14px 28px;background:#f7fafa;color:#8a9aa8;font-size:12px">أُرسل من نموذج الموقع · ${esc(meta)}</div>
</div></body></html>`;
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), '', d.msg, '', `— ${meta}`].join('\n');
  return { html, text };
}

export async function POST(req) {
  if (!sameOrigin(req)) return json({ ok: false, error: 'forbidden' }, 403);

  const len = Number(req.headers.get('content-length') || 0);
  if (len > 20000) return json({ ok: false, error: 'too_large' }, 413);

  let b;
  try {
    b = await req.json();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // فخ الروبوتات: حقل مخفي لا يملؤه إلا برنامج، أو إرسال أسرع من ثانيتين. نرد بنجاح وهمي دون إرسال.
  const tooFast = Number(b.t) > 0 && Date.now() - Number(b.t) < 2000;
  if (clean(b.website, 200) || tooFast) return json({ ok: true });

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown';
  if (limited(ip)) return json({ ok: false, error: 'rate_limited' }, 429);

  const d = {
    name: clean(b.name, MAX.name),
    phone: clean(b.phone, MAX.phone),
    email: clean(b.email, MAX.email),
    company: clean(b.company, MAX.company),
    plan: clean(b.plan, MAX.plan),
    needs: clean(b.needs, MAX.needs),
    msg: clean(b.msg, MAX.msg),
  };
  const bad = {};
  if (d.name.length < 2) bad.name = 1;
  if (d.msg.length < 5) bad.msg = 1;
  if (d.email && !EMAIL_RE.test(d.email)) bad.email = 1;
  if (!d.email && !d.phone) { bad.phone = 1; bad.email = 1; }
  if (Object.keys(bad).length) return json({ ok: false, error: 'invalid', fields: Object.keys(bad) }, 422);

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL || '').split(',').map((s) => s.trim()).filter(Boolean);
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to.length || !from) {
    console.error('[contact] متغيرات البيئة ناقصة: RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL');
    return json({ ok: false, error: 'not_configured' }, 500);
  }

  const meta = new Date().toLocaleString('ar-SA', { timeZone: 'Asia/Riyadh', dateStyle: 'medium', timeStyle: 'short' });
  const { html, text } = render(d, meta);
  const fromName = process.env.CONTACT_FROM_NAME || 'مسار أجا — طلبات المشاريع';

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: `${fromName} <${from}>`,
        to,
        reply_to: d.email || undefined,
        subject: `طلب مشروع جديد — ${oneLine(d.name)}${d.plan ? ` (${oneLine(d.plan)})` : ''}`,
        html,
        text,
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) {
      console.error('[contact] Resend', res.status, (await res.text()).slice(0, 300));
      return json({ ok: false, error: 'send_failed' }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    console.error('[contact] إرسال فاشل', e?.name || e);
    return json({ ok: false, error: 'send_failed' }, 502);
  }
}

export const GET = () => json({ ok: false, error: 'method_not_allowed' }, 405);
