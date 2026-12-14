// أعمال مسار أجا — المصدر الوحيد لصفحة «أعمالنا» وشريط الأعمال في الرئيسية.
//
// لإضافة عمل جديد (PDF أو فيديو أو صورة):
//   1) python3 scripts/optimize-works.py "<الملف>" <slug>     ← يضغطه ويجهزه في public/assets/works/<slug>/
//   2) python3 scripts/build-manifest.py                       ← يحدّث media.js
//   3) أضف سطر mk('<slug>', {...}) في المصفوفة أدناه.
//
//  title    : اسم العمل            cat : التصنيف (يتحول لمحطة وفلتر تلقائيا)
//  client   : العميل                desc: وصف مختصر يظهر في العارض
//  services : مصفوفة خدمات نفذناها   size: المقاس (اختياري)      home: true ليظهر في شريط الرئيسية
//  info     : أسطر تفاصيل إضافية [['المفتاح','القيمة'], …] (اختياري)
//  href     : رابط خارجي للعمل (اختياري)

import { media } from './media.js';

const pad = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
const pagesLb = (n) => (n === 1 ? 'صفحة واحدة' : n === 2 ? 'صفحتان' : n < 11 ? `${n} صفحات` : `${n} صفحة`);

const mk = (slug, o) => {
  const m = media[slug];
  const kind = m.video ? 'video' : m.pages ? 'pages' : 'image';
  const dir = m.dir;
  const first = m.video || (m.pages && m.pages[0]) || { w: m.cw, h: m.ch };
  const w = {
    slug, kind, dir, ...o,
    // type/src/poster: ما تقرأه البطاقات (الصفحة الرئيسية وصفحة الأعمال): الفيديو يعرض معاينة خفيفة، والباقي غلاف WebP صغير
    type: kind === 'video' ? 'video' : 'image',
    src: kind === 'video' ? `${dir}/${m.video.preview}` : `${dir}/${m.cover}`,
    poster: kind === 'video' ? `${dir}/${m.video.poster}` : '',
    ratio: `${first.w}/${first.h}`,
    cover: `${dir}/${m.cover}`,
    pages: (m.pages || []).map((p) => ({ ...p, src: `${dir}/${p.src}` })),
    video: m.video ? { ...m.video, src: `${dir}/${m.video.src}`, poster: `${dir}/${m.video.poster}` } : null,
    image: m.image ? `${dir}/${m.image}` : '',
  };
  // خلفية البطاقة (لون حافة الغلاف؛ الأبيض يخفف) ونسبة الإطار في صفحة الأعمال
  const hex = (m.tone || '#0b1f33').replace('#', '');
  const lum = (parseInt(hex.slice(0, 2), 16) * 0.299 + parseInt(hex.slice(2, 4), 16) * 0.587 + parseInt(hex.slice(4, 6), 16) * 0.114) / 255;
  w.tone = kind === 'video' ? '#0b1f33' : lum > 0.94 ? '#eef3f4' : `#${hex}`;
  w.wide = kind === 'video' && m.video.w > m.video.h;
  w.frame = kind === 'video' ? (w.wide ? '16/9' : '4/5') : first.h / first.w > 1.25 ? '4/5' : first.w / first.h > 1.5 ? '4/3' : '1/1';
  const typeLb = kind === 'video' ? 'فيديو' : kind === 'pages' ? 'تصميم مطبوع / رقمي' : 'صورة';
  w.details = [
    ['العميل', o.client],
    ['التصنيف', o.cat],
    ['النوع', typeLb],
    o.size && ['المقاس', o.size],
    kind === 'pages' && ['عدد الصفحات', pagesLb(m.pages.length)],
    kind === 'video' && ['المدة', pad(m.video.duration)],
    kind === 'video' && ['الأبعاد', m.video.h > m.video.w ? 'عمودي 9:16' : 'أفقي 16:9'],
    ...(o.info || []),
  ].filter((x) => x && x[1]);
  return w;
};

export const works = [
  mk('bash-sold-out', {
    title: 'احتفالية The Sold Out Bash', cat: 'حملات وفعاليات', client: 'BASH', size: '18.5 × 26.5 سم', home: true,
    desc: 'حملة كاملة لاحتفالية نفاد العطور: رسالة واضحة، ألوان دافئة، وتصاميم متتابعة تحكي قصة الاحتفال صفحة بعد صفحة.',
    services: ['فكرة الحملة', 'تصميم الدعوات', 'مواد الفعالية'],
  }),
  mk('reel-01', {
    title: 'ريل من قلب الفعاليات', cat: 'فيديوهات', client: 'BASH', home: true,
    desc: 'مقطع عمودي يلتقط أجواء الفعالية من منظور الحضور، مصمم للنشر على ريلز وتيك توك وسناب.',
    services: ['تصوير', 'مونتاج', 'محتوى قصير'],
  }),
  mk('hours-video', {
    title: 'فيلم HOURS: من هالديرة استلهمنا حكايتنا', cat: 'فيديوهات', client: 'HOURS', home: true,
    desc: 'فيلم عمودي قصير يحكي قصة العطر من قلعة حائل ليلا، بإضاءة دافئة ونص يفتتح الحكاية.',
    services: ['إخراج', 'تصوير', 'مونتاج', 'كتابة النص'],
  }),
  mk('brand-reel-02', {
    title: 'تجربة الشراء في HOURS', cat: 'فيديوهات', client: 'HOURS',
    desc: 'لقطات قريبة بإضاءة سينمائية تروي لحظة الدفع والشراء، ضمن حملة عطور HOURS، ومصممة للنشر العمودي على ريلز وتيك توك وسناب.',
    services: ['تصوير', 'مونتاج', 'محتوى قصير'],
  }),
  mk('bash-post-sizes', {
    title: 'بوست الاحتفالية بكل المقاسات', cat: 'سوشيال ميديا', client: 'BASH', size: '28.6 × 35.7 سم (4:5)', home: true,
    desc: 'تصميم بوست الاحتفالية بنسخ جاهزة لكل المنصات، بنفس الهوية ونفس الرسالة بدون أن يفقد أي مقاس قوته.',
    services: ['تصاميم سوشيال ميديا', 'تعدد المقاسات'],
  }),
  mk('hours-cubes', {
    title: 'كيوبات عطور HOURS', cat: 'مطبوعات', client: 'HOURS', size: 'A3 أفقي', home: true,
    desc: 'تصميم كيوبات عرض بأبعاد مدروسة لعطور HOURS، مع لوحة مقاسات توضح كل كيوب وتسهّل الطباعة والتنفيذ.',
    services: ['تصميم العرض', 'لوحة المقاسات', 'جاهزية الطباعة'],
  }),
  mk('flower-card', {
    title: 'كارد توزيعات الورد', cat: 'مطبوعات', client: 'BASH', size: '21 × 16 سم',
    desc: 'كارد توزيعات بشكل مقصوص يحمل شعار العلامة وعبارة تبقى في الذاكرة، يرافق الورد ويزيد أثر الهدية.',
    services: ['تصميم الكارد', 'ملف القص', 'جاهزية الطباعة'],
  }),
  mk('opening-invite', {
    title: 'دعوة افتتاح مغسلة نجم الرغوة', cat: 'سوشيال ميديا', client: 'نجم الرغوة التجارية',
    desc: 'دعوة رقمية خاصة بتصميم عصري داكن، تعرض الموعد والمكان ومزايا الافتتاح في شاشة واحدة سهلة المشاركة.',
    services: ['تصميم الدعوة', 'محتوى الإعلان'],
  }),
  mk('stickers', {
    title: 'ستيكرات نجم الرغوة', cat: 'مطبوعات', client: 'نجم الرغوة التجارية', size: 'A4',
    desc: 'مجموعة ستيكرات بشخصية مرحة وعبارات قصيرة، تعمل كهدية للعملاء وتنشر الاسم بشكل عفوي.',
    services: ['رسم الستيكرات', 'كتابة العبارات', 'ملف طباعة'],
  }),
  mk('medal-round', {
    title: 'ميدالية سيارتك بأيد أمينة', cat: 'مطبوعات', client: 'نجم الرغوة التجارية', size: '10 × 10 سم',
    desc: 'ميدالية دائرية بتصميم داكن تحمل شعار العلامة ورسالة طمأنة بسيطة لصاحب السيارة.',
    services: ['تصميم الميدالية', 'جاهزية الطباعة'],
  }),
  mk('mirror-label', {
    title: 'ملصق مرآة السيارة', cat: 'مطبوعات', client: 'نجم الرغوة التجارية', size: '10 × 5 سم',
    desc: 'ملصق بشكل مرآة السيارة يعلن أن السيارة تم غسلها بواسطة نجم الرغوة، تفصيلة صغيرة تصنع حضورا.',
    services: ['تصميم الملصق', 'ملف القص'],
  }),
  mk('stars-card', {
    title: 'كرت النجوم', cat: 'مطبوعات', client: 'نجم الرغوة التجارية', size: '9 × 5.5 سم',
    desc: 'كرت ولاء يجمع العميل فيه خمس نجمات ويحصل على غسلة مجانية، بوجهين واضحين ولغة بصرية متسقة.',
    services: ['تصميم الكرت', 'فكرة الولاء'],
  }),
  mk('medal-strip', {
    title: 'ميدالية الشعار المختصر', cat: 'مطبوعات', client: 'نجم الرغوة التجارية', size: '5 × 2 سم',
    desc: 'نسخ مختصرة من الشعار على ميدالية صغيرة بأربع نسخ، جاهزة للقص والتطبيق على أكثر من خامة.',
    services: ['نسخ الشعار', 'ملف القص'],
  }),
  mk('najd-event', {
    title: 'فعالية مسار الشمال في سرايا نجد', cat: 'فيديوهات', client: 'سرايا نجد',
    desc: 'فيلم تغطية لفعالية مسار الشمال في سرايا نجد: لقطات جوية للموقع ليلا، وأجواء الحضور، والمنصة والإضاءة.',
    services: ['تصوير جوي', 'تصوير فعاليات', 'مونتاج'],
  }),
];

export const workCats = [...new Set(works.map((w) => w.cat))];
export const workClients = [...new Set(works.map((w) => w.client).filter(Boolean))];
