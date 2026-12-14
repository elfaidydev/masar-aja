// المصدر الوحيد لقائمة العملاء: أضف شعاراً جديداً هنا فقط (ملف webp في public/assets/clients) فيظهر في الرئيسية والخدمات وعن مسار أجا وأعمالنا.

const brandLogos = [
  ['جمعية إتقان الحرف بحائل', 'itqan', 566, 483],
  ['Hours Perfumes', 'hours', 612, 351],
  ['نجم الرغوة التجارية', 'najm', 826, 301],
  ['Business Trip', 'business-trip', 603, 314],
  ['سرايا نجد', 'saraya-najd', 900, 560],
  ['مسار الشمال', 'northern-trail', 900, 560],
  ['مجموعة اللحيدان التجارية', 'lahidan', 859, 293],
  ['أنجل كوفي', 'angel-coffee', 480, 480],
  ['أبل للاتصالات', 'apple-basma', 480, 480],
  ['أنج', 'ange', 480, 480],
  ['أرسلان', 'arslan', 480, 480],
  ['تراتوريا', 'trattoria', 480, 480],
  ['مربع الشاي', 'tea-square', 480, 480],
  ['قشم كوب', 'qesm-cup', 480, 480],
  ['علامة تجارية', 'q-brand', 640, 356],
  ['علامة المخيمات', 'camp', 480, 480],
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
