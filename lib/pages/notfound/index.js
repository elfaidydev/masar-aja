// صفحة 404: تيبوغرافي كبير بلا بطاقة. نص قصير وزر واحد.

import { arrow } from '../shared/icons.js';


export const notFound = () => `
<div class="page page--notfound" data-title="الصفحة غير متاحة">
  <section class="nf">
    <i class="nf__glow" aria-hidden="true"></i>

    <div class="nf__stage" aria-hidden="true">
      <div class="nf__num" dir="ltr"><span>4</span><span class="nf__f">0</span><span>4</span></div>
    </div>

    <div class="nf__copy">
      <h1 class="nf__t">الصفحة غير متاحة</h1>
      <p class="nf__d">الرابط الذي تبحث عنه غير موجود أو تم نقله. عد إلى الصفحة الرئيسية وسنكمل الطريق من هناك.</p>
      <a class="ab-btn ab-btn--solid nf__btn" href="/" data-link data-cursor="hover"><span>العودة للصفحة الرئيسية</span>${arrow}</a>
    </div>

  </section>
</div>`;
