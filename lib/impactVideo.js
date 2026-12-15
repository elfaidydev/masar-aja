import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const $ = (s, r) => r.querySelector(s);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;

/**
 * جيب تمام مرفوع (Hann): ميل صفر عند الطرفين وعند القمة، وأقصى ميل متوسط ≈ π فقط
 * → أبطأ وأنعم بكثير من smoothstep المكرر، بدون أي نقطة تسارع مفاجئة.
 */
const dome = (t) => 0.5 - 0.5 * Math.cos(2 * Math.PI * clamp01(t));

/**
 * السيكشن يسكرول طبيعيا (بدون pin).
 * - مسرح بارتفاع ثابت: تغيير حجم الكادر لا يعمل reflow لما حوله (سبب التقطيع قبل كده).
 * - التقدّم الهدف يأتي من السكرول، والقيمة المرسومة تلحق به بـ lerp في ticker واحد → حركة زبدة.
 */
export function initImpactVideo(root, { reduced, cleanups }) {
  if (!root) return;

  const stage = $('[data-showreel-stage]', root);
  const frame = $('[data-impact-vid-frame]', root);
  const ph = $('[data-impact-vid-ph]', root);
  const video = $('[data-impact-vid-el]', root);
  const header = document.querySelector('.header');
  if (!frame || !stage) return;

  const hasVideo = () => !!video?.getAttribute('src')?.trim();
  if (hasVideo()) root.classList.add('showreel__track--has-src');

  const headerPad = () => {
    const l = header ? parseFloat(getComputedStyle(header).paddingLeft) : 0;
    return l > 0 ? l : Math.max(24, Math.min(110, window.innerWidth * 0.065));
  };

  const M = { maxW: 0, minW: 0, rMax: 0, rMin: 0 };
  const measure = () => {
    const small = window.innerWidth <= 1180;
    M.maxW = Math.round(window.innerWidth - headerPad() * 2); // = عرض الهيدر بالضبط
    M.minW = Math.round(M.maxW * (small ? 0.82 : 0.7));
    M.rMax = small ? 18 : 24;
    M.rMin = small ? 22 : 30;
    stage.style.height = `${Math.round((M.maxW * 9) / 16)}px`;
  };

  const paint = (t) => {
    const d = dome(t);
    const w = lerp(M.minW, M.maxW, d);
    frame.style.width = `${w.toFixed(2)}px`;
    frame.style.borderRadius = `${lerp(M.rMin, M.rMax, d).toFixed(2)}px`;
    if (ph) ph.style.opacity = String((1 - d * 0.3).toFixed(3));
  };

  const syncPlay = (t) => {
    if (!hasVideo() || !video) return;
    if (t > 0.2 && t < 0.82) video.play()?.catch?.(() => {});
    else video.pause();
  };

  measure();

  if (reduced) {
    frame.style.width = `${M.maxW}px`;
    return;
  }

  root.classList.add('showreel__track--ready');

  let target = 0;
  let cur = 0;
  paint(0);

  const tick = () => {
    const diff = target - cur;
    if (Math.abs(diff) < 0.00008) {
      if (cur !== target) {
        cur = target;
        paint(cur);
      }
      return;
    }
    /* lerp مستقل عن معدل الإطارات */
    const k = 1 - Math.pow(1 - 0.06, gsap.ticker.deltaRatio());
    cur += diff * k;
    paint(cur);
    syncPlay(cur);
  };
  gsap.ticker.add(tick);

  const st = ScrollTrigger.create({
    trigger: stage,
    start: 'top 100%',
    end: 'bottom 0%',
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      target = self.progress;
    },
    onRefresh: (self) => {
      measure();
      target = self.progress;
      cur = target;
      paint(cur);
    },
  });

  cleanups.push(() => {
    gsap.ticker.remove(tick);
    st.kill();
    frame.style.width = '';
    frame.style.borderRadius = '';
    stage.style.height = '';
    root.classList.remove('showreel__track--ready');
  });
}
