// Global hover effect: a short random-letters scramble on every link and button.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const STEPS = 4;
  const INTERVAL = 45;
  const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const LOWER = 'abcdefghijklmnopqrstuvwxyz';
  const pick = (s) => s[Math.floor(Math.random() * s.length)];
  const rand = (ch) => (/[A-Z]/.test(ch) ? pick(UPPER) : /[a-z]/.test(ch) ? pick(LOWER) : ch);

  const textNodes = (el) => {
    const out = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) out.push(walker.currentNode);
    return out;
  };

  const running = new WeakSet();

  const scramble = (el) => {
    if (running.has(el)) return;
    const nodes = textNodes(el);
    if (!nodes.length) return;
    running.add(el);
    const originals = nodes.map((n) => n.nodeValue);
    let step = 0;

    const tick = () => {
      step += 1;
      if (step > STEPS) {
        nodes.forEach((n, i) => { n.nodeValue = originals[i]; });
        running.delete(el);
        return;
      }
      // Each step settles more letters from the left; the rest stay random.
      const settled = step / (STEPS + 1);
      nodes.forEach((n, i) => {
        const src = originals[i];
        const keep = Math.floor(src.length * settled);
        n.nodeValue = src.slice(0, keep) + [...src.slice(keep)].map(rand).join('');
      });
      setTimeout(tick, INTERVAL);
    };
    tick();
  };

  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest && e.target.closest('a, button');
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    scramble(el);
  });
})();
