// Lightweight confetti burst without external deps
export function fireConfetti() {
  try {
    const count = 90;
    const defaults = { spread: 60, ticks: 200, gravity: 0.6 };

    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.pointerEvents = 'none';
    canvas.style.left = '0';
    canvas.style.top = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const ctx2 = ctx;

    const colors = ['#FF6B6B', '#FFD166', '#6BCB77', '#4D96FF', '#C084FC'];

    const particles: any[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        vx: (Math.random() - 0.5) * 12,
        vy: Math.random() * -8 - 2,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        drag: 0.995,
      });
    }

    let frame = 0;
    function draw() {
      frame++;
      if (!ctx2) return;
      ctx2.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.vy += defaults.gravity * 0.03;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += 0.1;

        // safe-guard ctx usage
        ctx2.save();
        ctx2.translate(p.x, p.y);
        ctx2.rotate(p.rot);
        ctx2.fillStyle = p.color;
        ctx2.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx2.restore();
      });

      if (frame < defaults.ticks) {
        requestAnimationFrame(draw);
      } else {
        // cleanup
        document.body.removeChild(canvas);
      }
    }

    requestAnimationFrame(draw);
  } catch (e) {
    // silence in case DOM not ready
    // console.warn('confetti failed', e);
  }
}
