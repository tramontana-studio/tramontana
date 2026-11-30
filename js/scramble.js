// Global hover effect: a short random-letters scramble on every link and button.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Same effect as the Berlin / Milano / Trapani cities: each letter flickers
  // through random upper/lower-case letters, settling on the real one over the steps.
  const STEPS = 8;
  const INTERVAL = 2000 / 18; // same per-step speed as the cities (2s over 18 steps)
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  const rnd = (set) => set[Math.floor(Math.random() * set.length)];
  // Letters flicker through letters, digits through digits (the coordinates are mostly digits).
  const scrambleChar = (ch) => (/[A-Za-z]/.test(ch) ? rnd(CHARS) : /[0-9]/.test(ch) ? rnd('0123456789') : ch);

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
      if (step >= STEPS) {
        nodes.forEach((n, i) => { n.nodeValue = originals[i]; });
        running.delete(el);
        return;
      }
      nodes.forEach((n, i) => {
        n.nodeValue = [...originals[i]]
          .map((ch) => (Math.random() > step / STEPS ? scrambleChar(ch) : ch))
          .join('');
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
