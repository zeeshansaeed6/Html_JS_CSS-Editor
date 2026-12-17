export const PRESETS = [
  {
    id: 'interactive-card',
    name: 'Interactive Glass Card',
    html: `<main class="stage">
  <article class="card" id="tiltCard">
    <span class="badge">Live Sandbox</span>
    <h1>Build &amp; Preview Instantly</h1>
    <p>
      Edit HTML, CSS, and JavaScript in real time. Move your cursor
      over this card or click the counter below.
    </p>
    <div class="actions">
      <button type="button" id="countBtn">Clicks: 0</button>
      <button type="button" class="secondary" id="logBtn">Log Event</button>
    </div>
  </article>
</main>`,
    css: `* {
  box-sizing: border-box;
  margin: 0;
}

body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 20% 20%, #1e293b, #0f172a 70%);
  color: #f8fafc;
  font-family: system-ui, -apple-system, sans-serif;
  padding: 24px;
}

.card {
  max-width: 400px;
  padding: 28px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(12px);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.35);
  transition: transform 180ms ease, border-color 180ms ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: rgba(96, 165, 250, 0.45);
}

.badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #60a5fa;
  background: rgba(59, 130, 246, 0.15);
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 14px;
}

h1 {
  font-size: 22px;
  line-height: 1.25;
  margin-bottom: 10px;
}

p {
  font-size: 14px;
  line-height: 1.6;
  color: #cbd5e1;
  margin-bottom: 20px;
}

.actions {
  display: flex;
  gap: 10px;
}

button {
  padding: 10px 16px;
  border-radius: 8px;
  border: none;
  background: #3b82f6;
  color: #ffffff;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: background 150ms ease, transform 100ms ease;
}

button:hover {
  background: #2563eb;
}

button:active {
  transform: scale(0.97);
}

button.secondary {
  background: rgba(255, 255, 255, 0.1);
}

button.secondary:hover {
  background: rgba(255, 255, 255, 0.18);
}`,
    js: `const countBtn = document.getElementById('countBtn');
const logBtn = document.getElementById('logBtn');
let clicks = 0;

countBtn.addEventListener('click', () => {
  clicks += 1;
  countBtn.textContent = \`Clicks: \${clicks}\`;
  console.log(\`Counter updated to \${clicks}\`);
});

logBtn.addEventListener('click', () => {
  console.info('Snapshot:', { clicks, timestamp: new Date().toLocaleTimeString() });
});

console.log('Interactive Glass Card ready!');`,
  },
  {
    id: 'canvas-particles',
    name: 'Canvas Constellation',
    html: `<canvas id="sky"></canvas>
<div class="hud">Move your pointer across the canvas</div>`,
    css: `html, body {
  margin: 0;
  height: 100%;
  overflow: hidden;
  background: #090d16;
  font-family: system-ui, sans-serif;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.hud {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #94a3b8;
  font-size: 12px;
  pointer-events: none;
}`,
    js: `const canvas = document.getElementById('sky');
const ctx = canvas.getContext('2d');
const pointer = { x: -999, y: -999 };
let nodes = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  nodes = Array.from({ length: 48 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.9,
    vy: (Math.random() - 0.5) * 0.9,
  }));
}

window.addEventListener('resize', resize);
window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    a.x += a.vx;
    a.y += a.vy;
    if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

    ctx.fillStyle = '#60a5fa';
    ctx.beginPath();
    ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
    ctx.fill();

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 110) {
        ctx.strokeStyle = \`rgba(96, 165, 250, \${1 - dist / 110})\`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
    if (pDist < 140) {
      ctx.strokeStyle = \`rgba(250, 204, 21, \${1 - pDist / 140})\`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.stroke();
    }
  }

  requestAnimationFrame(tick);
}

resize();
tick();`,
  },
  {
    id: 'css-grid-art',
    name: 'CSS Bauhaus Grid',
    html: `<section class="poster" aria-label="Bauhaus Geometric Poster">
  <div class="tile red"></div>
  <div class="tile cream circle"></div>
  <div class="tile navy"></div>
  <div class="tile yellow half-top"></div>
  <div class="tile ink title-block">
    <span>BAUHAUS</span>
    <small>CSS GRID</small>
  </div>
  <div class="tile blue circle-sm"></div>
</section>`,
    css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #141414;
  font-family: system-ui, sans-serif;
}

.poster {
  display: grid;
  grid-template-columns: repeat(3, 110px);
  grid-template-rows: repeat(2, 110px);
  gap: 8px;
  padding: 14px;
  background: #f4efe6;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
}

.tile {
  position: relative;
  overflow: hidden;
  transition: transform 200ms ease;
}

.tile:hover {
  transform: scale(0.96);
}

.red { background: #d93829; }
.cream { background: #e9e2d0; }
.navy { background: #1d3557; }
.yellow { background: #eab308; }
.ink { background: #18181b; color: #f4efe6; }
.blue { background: #2563eb; }

.circle::after {
  content: '';
  position: absolute;
  inset: 16px;
  border-radius: 50%;
  background: #18181b;
}

.half-top::after {
  content: '';
  position: absolute;
  inset: 50% 0 0 0;
  background: #d93829;
}

.circle-sm::after {
  content: '';
  position: absolute;
  inset: 28px;
  border-radius: 50%;
  background: #eab308;
}

.title-block {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.title-block small {
  font-weight: 500;
  font-size: 10px;
  opacity: 0.7;
}`,
    js: `document.querySelectorAll('.tile').forEach((tile, idx) => {
  tile.addEventListener('click', () => {
    console.log(\`Clicked Bauhaus tile #\${idx + 1}\`);
  });
});`,
  },
  {
    id: 'blank',
    name: 'Blank Snippet',
    html: `<div class="container">
  <h1>Hello, CodeForge!</h1>
  <p>Start writing HTML, CSS, and JS.</p>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 2rem;
  color: #0f172a;
}`,
    js: `console.log('Ready!');`,
  },
];

