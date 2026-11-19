// شريط شعارات العلامات التي نعمل معها (مشترك بين الرئيسية والخدمات وعن مسار أجا).

const brandLogos = [
  ['جمعية إتقان الحرف بحائل', 'itqan', 566, 483],
  ['Hours Perfumes', 'hours', 612, 351],
  ['نجم الرغوة التجارية', 'najm', 826, 301],
  ['Business Trip', 'business-trip', 603, 314],
  ['مجموعة اللحيدان التجارية', 'lahidan', 859, 293],
];

export const brandGroup = () =>
  `<div class="marquee__group">${brandLogos
    .map(
      ([n, f, w, h]) => `
    <div class="bcard" data-cursor="hover">
      <img class="bcard__logo" src="/assets/clients/${f}.webp" width="${w}" height="${h}" alt="${n}" loading="lazy" decoding="async" draggable="false">
    </div>`
    )
    .join('')}</div>`;
