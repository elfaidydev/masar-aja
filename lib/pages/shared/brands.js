// المصدر الوحيد لقائمة العملاء: أضف شعاراً جديداً هنا فقط (ملف webp في public/assets/clients) فيظهر في الرئيسية والخدمات وعن مسار أجا وأعمالنا.

const brandLogos = [
  ['جمعية إتقان الحرف بحائل', 'itqan-u', 900, 469],
  ['Hours Perfumes', 'hours-u', 900, 469],
  ['نجم الرغوة التجارية', 'najm-u', 900, 469],
  ['Business Trip', 'business-trip', 603, 314],
  ['سرايا نجد', 'saraya-najd-u', 900, 469],
  ['مسار الشمال', 'northern-trail-u', 900, 469],
  ['مجموعة اللحيدان التجارية', 'lahidan-u', 900, 469],
  ['أنجل كوفي', 'angel-coffee-u', 900, 469],
  ['أبل للاتصالات', 'apple-basma-u', 900, 469],
  ['أنج', 'ange-u', 900, 469],
  ['أرسلان', 'arslan-u', 900, 469],
  ['تراتوريا', 'trattoria-u', 900, 469],
  ['مربع الشاي', 'tea-square-u', 900, 469],
  ['قشم كوب', 'qesm-cup-u', 900, 469],
  ['مخيم أورجينال', 'camp-u', 900, 469],
];

export const brandGroup = () =>
  `<div class="marquee__group">${brandLogos
    .map(
      ([n, f, w, h]) => `
    <div class="bcard" data-cursor="hover">
      <img class="bcard__logo${w === h ? ' bcard__logo--round' : ''}" src="/assets/clients/${f}.webp" width="${w}" height="${h}" alt="${n}" loading="lazy" decoding="async" draggable="false">
    </div>`
    )
    .join('')}</div>`;
