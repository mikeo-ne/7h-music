// Background animation: slow gold sound waves and drifting dust behind the whole site.
// One fixed canvas, blended with "screen" so it glows over dark sections and photos
// without changing text colour. Runs at ~30 fps, pauses when the tab is hidden, and
// draws a single still frame for visitors who prefer reduced motion.
(() => {
  const canvas = document.createElement('canvas');
  canvas.className = 'bg-waves';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const GOLD = '201,162,75';   // --gold
  const GREEN = '29,185,84';   // --spot (Spotify green), used once for a faint accent wave
  let w = 0, h = 0, dpr = 1, dust = [], running = false, last = 0, raf = 0, t = 0;

  const waves = [
    { y: .30, amp: 42, len: 620, speed: .00022, alpha: .22, color: GOLD,  width: 1.4 },
    { y: .48, amp: 64, len: 900, speed: .00015, alpha: .17, color: GOLD,  width: 1.8 },
    { y: .62, amp: 36, len: 480, speed: .00030, alpha: .13, color: GREEN, width: 1.2},
    { y: .78, amp: 54, len: 760, speed: .00018, alpha: .19, color: GOLD,  width: 1.5 }
  ];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(70, (w * h) / 22000));
    dust = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.4 + .4, vy: -(Math.random() * .12 + .03),
      vx: (Math.random() - .5) * .06, a: Math.random() * .45 + .2
    }));
    draw(0);
  }

  function draw(dt) {
    ctx.clearRect(0, 0, w, h);
    const scroll = window.scrollY * .0006; // the waves shift gently as you scroll
    for (const wave of waves) {
      ctx.beginPath();
      for (let x = 0; x <= w + 8; x += 8) {
        const p = (x / wave.len) * Math.PI * 2;
        const y = wave.y * h
          + Math.sin(p + t * wave.speed * 6 + scroll) * wave.amp
          + Math.sin(p * 2.3 - t * wave.speed * 4) * wave.amp * .35;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${wave.color},${wave.alpha})`;
      ctx.lineWidth = wave.width;
      ctx.stroke();
    }
    for (const d of dust) {
      d.x += d.vx * dt * .06; d.y += d.vy * dt * .06;
      if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; }
      if (d.x < -4) d.x = w + 4; else if (d.x > w + 4) d.x = -4;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${GOLD},${d.a})`;
      ctx.fill();
    }
  }

  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(now - last, 100);
    if (dt < 33) return; // cap at ~30 fps
    last = now; t += dt;
    draw(dt);
  }

  function start() {
    if (running || reduce.matches || document.hidden) return;
    running = true; last = performance.now(); raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  let resizeTimer;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  window.addEventListener('scroll', () => { if (!running) draw(0); }, { passive: true });
  reduce.addEventListener('change', () => { stop(); draw(0); start(); });

  resize();
  start();
})();
