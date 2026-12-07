document.querySelectorAll('[data-toggle]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    document.getElementById(trigger.dataset.toggle)?.classList.toggle('is-open');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('.popup.is-open').forEach((p) => p.classList.remove('is-open'));
});

document.querySelector('.contact').addEventListener('click', (e) => {
  e.preventDefault();
  const from = window.scrollY;
  const to = document.documentElement.scrollHeight - window.innerHeight;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return window.scrollTo(0, to);
  // Slow eased scroll (the native 'smooth' one is fast and linear-ish).
  const duration = Math.min(3200, Math.max(1400, Math.abs(to - from) * 0.6));
  const t0 = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - t0) / duration);
    const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2; // easeInOutCubic
    window.scrollTo(0, from + (to - from) * e);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});

const marqueeTrack = document.querySelector('.marquee__track');
const flushMarquee = () => {
  const span = marqueeTrack.querySelector('span');
  const cs = getComputedStyle(span);
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = cs.font;
  const m = ctx.measureText(span.textContent);
  const lineHeight = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize);
  const baseline = (lineHeight - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
  marqueeTrack.style.marginTop = -(baseline - m.actualBoundingBoxAscent) + 'px';
};
flushMarquee();
Stage.onChange(flushMarquee);
if (document.fonts) document.fonts.ready.then(flushMarquee);
