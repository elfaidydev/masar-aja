// صفحة أعمالنا (قيد الإعداد).

import { footer } from '../shared/footer.js';

const wkIco = `<svg viewBox="0 0 260 220" aria-hidden="true">
  <circle class="wk-halo" cx="130" cy="110" r="104" fill="#f2f8f8"/>
  <g class="wk-gA" style="transform-origin:100px 125px"><path d="M118.1 78.4 L127.8 69.6 L137.7 75.7 L134.0 88.3 L142.0 97.9 L155.0 96.5 L159.4 107.3 L149.0 115.3 L149.9 127.8 L161.3 134.3 L158.5 145.6 L145.4 146.0 L138.7 156.6 L144.1 168.5 L135.2 176.0 L124.4 168.6 L112.8 173.3 L110.1 186.2 L98.5 187.0 L94.1 174.6 L81.9 171.6 L72.2 180.4 L62.3 174.3 L66.0 161.7 L58.0 152.1 L45.0 153.5 L40.6 142.7 L51.0 134.7 L50.1 122.2 L38.7 115.7 L41.5 104.4 L54.6 104.0 L61.3 93.4 L55.9 81.5 L64.8 74.0 L75.6 81.4 L87.2 76.7 L89.9 63.8 L101.5 63.0 L105.9 75.4Z" fill="#18ada9" stroke="#18ada9" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="125" r="30" fill="#f2f8f8"/><circle cx="100" cy="125" r="14" fill="#18ada9"/><circle cx="100" cy="125" r="5.5" fill="#f2f8f8"/></g>
  <g class="wk-gB" style="transform-origin:169.7px 66.5px"><path d="M198.4 62.2 L207.7 65.3 L206.9 74.2 L197.2 75.7 L193.0 83.8 L197.4 92.5 L190.5 98.3 L182.6 92.5 L174.0 95.2 L170.9 104.5 L162.0 103.7 L160.5 94.0 L152.5 89.8 L143.7 94.2 L137.9 87.3 L143.8 79.4 L141.0 70.8 L131.7 67.7 L132.5 58.8 L142.2 57.3 L146.4 49.3 L142.0 40.5 L148.9 34.7 L156.8 40.6 L165.4 37.8 L168.5 28.5 L177.4 29.3 L178.9 39.0 L187.0 43.2 L195.7 38.8 L201.5 45.7 L195.7 53.6Z" fill="#14958f" stroke="#14958f" stroke-width="3" stroke-linejoin="round"/><circle cx="169.7" cy="66.5" r="17" fill="#f2f8f8"/><circle cx="169.7" cy="66.5" r="8" fill="#14958f"/></g>
  <g class="wk-sp"><path d="M216 150v20M206 160h20" stroke="#18ada9" stroke-width="3" stroke-linecap="round"/></g>
  <g class="wk-sp wk-sp2"><path d="M34 46v14M27 53h14" stroke="#18ada9" stroke-width="3" stroke-linecap="round"/></g>
</svg>`;

export const work = () => `
<div class="page page--work" data-title="أعمالنا">
  <section class="wk wrap">
    <div class="wk__ico" data-fade>${wkIco}</div>
    <p class="wk__t" data-fade>جاري العمل على هذه الصفحة<span class="wk__d" aria-hidden="true"><i></i><i></i><i></i></span></p>
  </section>
  ${footer}
</div>`;
