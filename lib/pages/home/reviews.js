// آراء العملاء في الرئيسية.

const reviews = [
  { q: 'فكيتوا أزمة، كان فيه مساحات بلشانين فيها. والحمدلله الفكرة هذي سهلة تتطبق، وشكلها خيالي. إبداع تبارك الله.', n: 'HOURS', r: 'صاحب البراند', tone: 'b', rot: 2.4, lift: 6 },
  { q: 'لولا ثقتي بقدراتكم وتميزكم ما اخترتكم مبدعين. وصدقا، ليس مجاملة: عندكم رؤية وتميز عن غيركم. تعاملت مع كثيرين، ولكن مثل ما تقدمونه من روح وإبداع وحس بأهمية المسؤولية، والحرص على الخروج عن المعتاد، لم يحصل.', n: 'جمعية إتقان الحرف بحائل', r: 'شريك نجاح', tone: 'c', rot: -2, lift: 38 },
  { q: 'بصراحة سعيدين جدا بتعاملنا معكم. من أول تعاون لمسنا فيكم اهتماما وحرصا كبيرا على أدق التفاصيل، وأفكاركم دائما فيها لمسة مختلفة عن المعتاد. الجميل فيكم أنكم لا تكتفون بتنفيذ المطلوب، بل تضيفون وتقترحون أفكارا تخدم مشروعنا وتطلع بأفضل صورة.', n: 'مغاسل نجم الرغوة', r: 'شريك نجاح', tone: 'd', rot: 2.8, lift: 16 },
];

const rcardMarkup = (r) => `
    <article class="rcard rcard--${r.tone}" data-cursor="hover" style="--rot:${r.rot}deg;--lift:${r.lift}px">
      <div class="rcard__stars" aria-hidden="true">${stars}</div>
      <div class="rcard__who">
        <p class="rcard__name">${r.n}</p>
        <p class="rcard__role">${r.r.replace(/\s*—\s*/g, ' · ')}</p>
      </div>
      <blockquote class="rcard__q"><p>${r.q}</p></blockquote>
    </article>`;

export const tstGroup = () => `<div class="marquee__group tst__group">${[...reviews, ...reviews].map((r) => rcardMarkup(r)).join('')}</div>`;

const stars = '★★★★★';
