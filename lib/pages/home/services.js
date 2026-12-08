// بطاقات الخدمات في الرئيسية.

import { arrow } from '../shared/icons.js';

/* الخدمات كاملة، كل خدمة منفصلة بسطر واحد يُقرأ بسرعة (نفس ترتيب صفحة الخدمات) */
export const svcList = [
  { n: '01', t: 'الاستراتيجيات التسويقية', d: 'خطة واضحة تقود قراراتك نحو النمو' },
  { n: '02', t: 'بناء الهوية التجارية', d: 'هوية تميز علامتك وتبقى في الذاكرة' },
  { n: '03', t: 'التصميم الإبداعي', d: 'تصاميم تعبر عن علامتك بوضوح واتساق' },
  { n: '04', t: 'إدارة التواصل الاجتماعي', d: 'محتوى وتفاعل يومي مع جمهورك' },
  { n: '05', t: 'صناعة المحتوى والإنتاج المرئي', d: 'كتابة وتصوير وفيديو باحترافية' },
  { n: '06', t: 'الحملات الإبداعية', d: 'أفكار قوية تتحول إلى حملات مؤثرة' },
  { n: '07', t: 'العلاقات العامة', d: 'صورة ذهنية قوية وسمعة موثوقة' },
  { n: '08', t: 'الإعلانات الرقمية', d: 'الجمهور المناسب بأفضل عائد' },
  { n: '09', t: 'إنشاء وتطوير المشاريع', d: 'من دراسة الفكرة حتى الإطلاق' },
  { n: '10', t: 'الاستشارات التسويقية', d: 'توصيات واضحة لقرارات أذكى' },
  { n: '11', t: 'إنشاء وتصميم وتطوير مواقع إلكترونية وتطبيقات جوال ومتاجر سلة', d: 'مواقع وتطبيقات ومتاجر سلة احترافية تعكس هوية علامتك' },
];

const svcIco = {
  '01': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/></svg>`,
  '02': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 4 8 4.2-8 4.2-8-4.2Z"/><path d="m4 12.2 8 4.2 8-4.2"/><path d="m4 16.2 8 4.2 8-4.2"/></svg>`,
  '03': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19Z"/><path d="m14 7 3 3"/></svg>`,
  '04': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-7l-4.5 4v-4H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Z"/></svg>`,
  '05': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="6" width="12.5" height="12" rx="2.5"/><path d="m16 11 4.5-2.5v7L16 13"/></svg>`,
  '06': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4l11 4V6Z"/><path d="M15 9.5c2.2.3 3.5 1.2 3.5 2.5s-1.3 2.2-3.5 2.5"/><path d="M7 14.5 8.5 20"/></svg>`,
  '07': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.5 2.5 5.3 5.8.8-4.2 4.1 1 5.8L12 16.7 6.9 19.5l1-5.8-4.2-4.1 5.8-.8Z"/></svg>`,
  '08': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19V9m7 10V5m7 14v-7"/></svg>`,
  '09': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c3.5 2 5 5.5 4.5 9.5L12 17l-4.5-4.5C7 8.5 8.5 5 12 3Z"/><circle cx="12" cy="9.5" r="1.600"/><path d="M7.5 13.5 5 14l1 4 3-1.5M16.5 13.5 19 14l-1 4-3-1.5"/></svg>`,
  '10': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.900c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3Z"/></svg>`,
  '11': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9h17"/><path d="m10 12.5-2 2 2 2m4-4 2 2-2 2"/></svg>`,
};

export const svcItemMarkup = (c) => `
      <li><a href="/services" data-link class="svq__r" data-cursor="hover">
        <span class="svq__ico">${svcIco[c.n]}</span>
        <span class="svq__t">
          <span class="svq__k"><small>${c.n}</small><b>${c.t}</b></span>
          <em>${c.d}</em>
        </span>
        <i class="svq__a" aria-hidden="true">${arrow}</i>
      </a></li>`;
