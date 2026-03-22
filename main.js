/* ========================================================
   ML Roadmap 2025-26 — main.js v2
   - Theme toggle (sun/moon button)
   - 3D tree with clickable nodes → scroll to chapter
   - Chapter rendering, progress tracking
======================================================== */

/* ──────────────── THEME ──────────────────────────── */
function toggleTheme() {
  const html = document.documentElement;
  const cur  = html.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  const lbl = document.getElementById('themeLabel');
  if (lbl) lbl.textContent = next === 'dark' ? 'Light' : 'Dark';
}

(function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const lbl = document.getElementById('themeLabel');
  if (lbl) lbl.textContent = saved === 'dark' ? 'Light' : 'Dark';
})();

/* ──────────────── SCROLL HELPER ─────────────────── */
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ──────────────── STATE ──────────────────────────── */
const state = {
  completed: new Set(JSON.parse(localStorage.getItem('ml_completed') || '[]'))
};

/* ──────────────── HELPERS ──────────────────────────── */
function hex2rgba(hex, a) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}

/* ──────────────── TOC ───────────────────────────── */
function buildTOC() {
  const grid = document.getElementById('tocGrid');
  CHAPTERS.forEach(ch => {
    const done = state.completed.has(ch.id);
    const row  = document.createElement('div');
    row.className = 'toc-row' + (done ? ' done' : '');
    row.id = `toc-${ch.id}`;
    row.innerHTML = `
      <span class="toc-dot" style="background:${ch.accent}"></span>
      <div class="toc-info">
        <div class="toc-name">${ch.title}</div>
        <div class="toc-time">${ch.time}</div>
      </div>
      <div class="toc-check" onclick="markDone('${ch.id}',event)">${done ? '✓' : ''}</div>
    `;
    row.addEventListener('click', e => {
      if (e.target.classList.contains('toc-check')) return;
      const target = document.getElementById(ch.id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => openChapter(ch.id), 350);
      }
    });
    grid.appendChild(row);
  });
}

/* ──────────────── CHAPTERS ──────────────────────── */
function buildChapters() {
  const box = document.getElementById('chaptersContainer');
  CHAPTERS.forEach((ch, i) => {
    const card = document.createElement('div');
    card.className = 'ch-card reveal';
    card.id = ch.id;
    card.style.setProperty('--c-accent', ch.accent);
    card.style.animationDelay = `${i * 0.04}s`;

    const phaseBg   = hex2rgba(ch.accent, 0.13);
    const phaseTxt  = ch.accent;
    const projIconBg = hex2rgba(ch.accent, 0.14);

    card.innerHTML = `
      <div class="ch-head" onclick="toggleCh('${ch.id}')">
        <div class="ch-bar"></div>
        <div class="ch-main">
          <div class="ch-meta">
            <span class="ch-num">Chapter ${ch.num}</span>
            <span class="ch-phase-tag" style="background:${phaseBg};color:${phaseTxt}">${ch.phaseLabel}</span>
            <span class="ch-tag">${ch.tag}</span>
          </div>
          <div class="ch-title">${ch.title}</div>
          <div class="ch-dur">${ch.time}</div>
        </div>
        <div class="ch-toggle"><span class="ch-arr">›</span></div>
      </div>
      <div class="ch-body">
        <div class="ch-intro">${ch.intro}</div>
        ${ch.sections.map(s => `
          <div class="ch-section">
            <div class="sec-lbl">${s.label}</div>
            ${s.topics.map(t => `
              <div class="topic">
                <div class="topic-row">
                  <span class="t-dot" style="background:${ch.accent}"></span>
                  <span class="t-txt">${t.text}</span>
                </div>
                ${t.subs.length ? `<div class="subs">${t.subs.map(sub => `
                  <div class="sub-row"><span class="s-dash">—</span><span class="s-txt">${sub}</span></div>
                `).join('')}</div>` : ''}
              </div>
            `).join('')}
          </div>
        `).join('')}
        <div class="ch-projs">
          <div class="projs-hd">
            <div class="projs-icon" style="background:${projIconBg}">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="${ch.accent}">
                <rect x="1" y="1" width="4" height="4" rx="1"/><rect x="7" y="1" width="4" height="4" rx="1"/>
                <rect x="1" y="7" width="4" height="4" rx="1"/><rect x="7" y="7" width="4" height="4" rx="1"/>
              </svg>
            </div>
            <span class="projs-lbl">Real-world projects</span>
            <span class="projs-ct">${ch.projects.length} project${ch.projects.length > 1 ? 's' : ''}</span>
          </div>
          <div class="projs-grid">
            ${ch.projects.map((p, pi) => `
              <div class="proj-c">
                <div class="proj-n">Project ${String(pi+1).padStart(2,'0')}</div>
                <div class="proj-nm">${p.name}</div>
                <div class="proj-d">${p.desc}</div>
                <div class="proj-tg">${p.tags.map(t => `<span class="proj-tag">${t}</span>`).join('')}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="ch-res">
          <div class="res-lbl">Free resources</div>
          ${ch.resources.map(r => `
            <div class="res-row">
              <span class="res-dot"></span>
              <span class="res-txt">${r.url
                ? `<a class="res-link" href="${r.url}" target="_blank" rel="noopener">${r.text}</a>`
                : r.text}</span>
            </div>
          `).join('')}
        </div>
        <div class="ch-foot">
          <button class="done-btn" onclick="markDone('${ch.id}',event)" id="dbtn-${ch.id}">
            <span id="dico-${ch.id}">${state.completed.has(ch.id) ? '✓' : '○'}</span>
            <span id="dtxt-${ch.id}">${state.completed.has(ch.id) ? 'Completed' : 'Mark complete'}</span>
          </button>
          <span style="font-size:11px;font-family:var(--ff-mono);color:var(--t3)">Chapter ${ch.num} · ${ch.time}</span>
        </div>
      </div>
    `;
    box.appendChild(card);
  });
}

function toggleCh(id) {
  const card = document.getElementById(id);
  if (card) card.classList.toggle('open');
}
function openChapter(id) {
  const card = document.getElementById(id);
  if (card && !card.classList.contains('open')) card.classList.add('open');
}

function markDone(id, e) {
  if (e) e.stopPropagation();
  const done = state.completed.has(id);
  if (done) state.completed.delete(id); else state.completed.add(id);
  localStorage.setItem('ml_completed', JSON.stringify([...state.completed]));
  syncDoneUI(id);
  updateProgress();
}

function syncDoneUI(id) {
  const done = state.completed.has(id);
  const tocRow = document.getElementById(`toc-${id}`);
  if (tocRow) {
    tocRow.classList.toggle('done', done);
    const chk = tocRow.querySelector('.toc-check');
    if (chk) chk.textContent = done ? '✓' : '';
  }
  const ico = document.getElementById(`dico-${id}`);
  const txt = document.getElementById(`dtxt-${id}`);
  if (ico) ico.textContent = done ? '✓' : '○';
  if (txt) txt.textContent = done ? 'Completed' : 'Mark complete';
}

function updateProgress() {
  const total = CHAPTERS.length;
  const done  = state.completed.size;
  const pct   = (done / total) * 100;
  document.getElementById('progFill').style.width = pct + '%';
  document.getElementById('progLabel').textContent = `${done} / ${total}`;
}

/* ──────────────── 3D TREE ────────────────────────── */
const TREE_NODES = [
  { id:'root',  label:'ML\nPath',  phase:null,         color:'#444',     x:0,    y:0,    z:0,     parent:null,   ch:null },
  { id:'ch0',   label:'Mindset\n+Setup',  phase:'foundation', color:'#7C6FF7', x:-2.2, y:1.3,  z:0.4,   parent:'root', ch:'ch0' },
  { id:'ch1',   label:'Python',          phase:'foundation', color:'#7C6FF7', x:-1.0, y:1.5,  z:1.2,   parent:'root', ch:'ch1' },
  { id:'ch2',   label:'Math\nfor ML',    phase:'data',       color:'#2CC98B', x:0.2,  y:1.5,  z:1.4,   parent:'root', ch:'ch2' },
  { id:'ch3',   label:'EDA\nData',       phase:'data',       color:'#2CC98B', x:1.5,  y:1.4,  z:0.8,   parent:'root', ch:'ch3' },
  { id:'ch4',   label:'ML\nAlgos',       phase:'ml',         color:'#F06A3A', x:-2.5, y:2.9, z:-0.4,   parent:'root', ch:'ch4' },
  { id:'ch5',   label:'Eval +\nTuning',  phase:'ml',         color:'#F06A3A', x:-1.1, y:2.7, z:-1.1,   parent:'root', ch:'ch5' },
  { id:'ch6',   label:'Deep\nLearning',  phase:'deep',       color:'#3A9EF0', x:0.5,  y:2.9, z:-1.5,   parent:'root', ch:'ch6' },
  { id:'ch7',   label:'LLMs\nFrontier',  phase:'frontier',   color:'#E8B84B', x:2.0,  y:3.1, z:-0.8,   parent:'root', ch:'ch7' },
  { id:'ch8',   label:'Deploy\n+Jobs',   phase:'deploy',     color:'#E85D5D', x:2.8,  y:2.8, z:0.5,    parent:'root', ch:'ch8' },
];

let canvas, ctx2d, W, H;
let rotX = 0.3, rotY = -0.2, zoom = 1;
let dragging = false, lastX = 0, lastY = 0;
let hovered = null;

function project3D(x, y, z) {
  const ry = rotY, rx = rotX;
  const x2 = x * Math.cos(ry) - z * Math.sin(ry);
  const z2 = x * Math.sin(ry) + z * Math.cos(ry);
  const y2 = y * Math.cos(rx) - z2 * Math.sin(rx);
  const z3 = y * Math.sin(rx) + z2 * Math.cos(rx);
  const fov = 5.5 + zoom * 2;
  const s = fov / (fov + z3);
  return { sx: W/2 + x2 * 90 * zoom * s, sy: H/2 + y2 * 80 * zoom * s, scale: s, z: z3 };
}

function resizeCanvas() {
  const wrapper = document.querySelector('.canvas-wrap');
  if (!wrapper) return;
  const dpr = window.devicePixelRatio || 1;
  W = wrapper.clientWidth;
  H = wrapper.clientHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width  = W + 'px';
  canvas.style.height = H + 'px';
  ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function isDark() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function drawTree() {
  if (!ctx2d) return;
  ctx2d.clearRect(0, 0, W, H);

  const dark = isDark();
  const textCol = dark ? '#EEEDF5' : '#18171E';
  const subCol  = dark ? '#8E8D9E' : '#5C5B6A';

  // project all nodes
  const proj = TREE_NODES.map(n => ({ ...n, ...project3D(n.x, n.y, n.z) }));
  const sorted = [...proj].sort((a,b) => a.z - b.z);

  // draw edges
  TREE_NODES.forEach(n => {
    if (!n.parent) return;
    const p  = proj.find(x => x.id === n.parent);
    const pp = proj.find(x => x.id === n.id);
    if (!p || !pp) return;
    ctx2d.beginPath();
    ctx2d.moveTo(p.sx, p.sy);
    ctx2d.lineTo(pp.sx, pp.sy);
    const col = n.color || '#888';
    ctx2d.strokeStyle = col + (dark ? '44' : '33');
    ctx2d.lineWidth = 1.5 * pp.scale;
    ctx2d.stroke();
  });

  // draw nodes
  sorted.forEach(n => {
    const r = (n.id === 'root' ? 24 : 17) * n.scale * zoom * 0.6;
    const isHov = hovered === n.id;
    const isDone = n.ch && state.completed.has(n.ch);
    const col = n.color || '#666';

    ctx2d.beginPath();
    ctx2d.arc(n.sx, n.sy, r + (isHov ? 3 : 0), 0, Math.PI * 2);
    ctx2d.fillStyle = col + (isHov ? 'EE' : isDone ? 'BB' : '99');
    ctx2d.fill();

    if (isHov || isDone) {
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 1.5;
      ctx2d.stroke();
    }

    // label text
    const lines = (n.label || '').split('\n');
    const fs = Math.max(9, Math.round(10.5 * n.scale * zoom * 0.72));
    ctx2d.font = `600 ${fs}px 'Plus Jakarta Sans', sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#fff';

    if (lines.length === 1) {
      ctx2d.fillText(lines[0], n.sx, n.sy);
    } else {
      const lh = fs * 1.2;
      lines.forEach((ln, li) => {
        ctx2d.fillText(ln, n.sx, n.sy - lh * 0.45 + li * lh * 0.9);
      });
    }

    // done checkmark
    if (isDone) {
      ctx2d.font = `bold ${Math.max(8, fs - 1)}px sans-serif`;
      ctx2d.fillStyle = '#fff';
      ctx2d.fillText('✓', n.sx + r * 0.6, n.sy - r * 0.6);
    }
  });
}

function getHit(mx, my) {
  let best = null, bd = 28;
  TREE_NODES.forEach(n => {
    const p = project3D(n.x, n.y, n.z);
    const r = (n.id === 'root' ? 24 : 17) * p.scale * zoom * 0.6 + 7;
    const d = Math.hypot(mx - p.sx, my - p.sy);
    if (d < r && d < bd) { bd = d; best = n.id; }
  });
  return best;
}

function initCanvas() {
  canvas = document.getElementById('roadmapCanvas');
  if (!canvas) return;
  ctx2d = canvas.getContext('2d');
  resizeCanvas();

  canvas.addEventListener('mousedown', e => {
    dragging = true;
    lastX = e.clientX; lastY = e.clientY;
  });
  canvas.addEventListener('mouseup', e => {
    const dx = Math.abs(e.clientX - lastX);
    const dy = Math.abs(e.clientY - lastY);
    if (dx < 5 && dy < 5) {
      const rect = canvas.getBoundingClientRect();
      const h = getHit(e.clientX - rect.left, e.clientY - rect.top);
      if (h) {
        const node = TREE_NODES.find(n => n.id === h);
        if (node && node.ch) {
          const target = document.getElementById(node.ch);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => openChapter(node.ch), 350);
          }
        }
      }
    }
    dragging = false;
  });
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    if (dragging) {
      rotY += (e.clientX - lastX) * 0.006;
      rotX += (e.clientY - lastY) * 0.006;
      lastX = e.clientX; lastY = e.clientY;
    } else {
      const h = getHit(mx, my);
      if (h !== hovered) {
        hovered = h;
        canvas.style.cursor = h ? 'pointer' : 'grab';
      }
    }
  });
  canvas.addEventListener('wheel', e => {
    zoom = Math.max(0.5, Math.min(2.5, zoom - e.deltaY * 0.002));
    e.preventDefault();
  }, { passive: false });
  canvas.addEventListener('mouseleave', () => { dragging = false; hovered = null; });

  // Touch
  canvas.addEventListener('touchstart', e => {
    lastX = e.touches[0].clientX; lastY = e.touches[0].clientY;
  }, { passive: true });
  canvas.addEventListener('touchmove', e => {
    rotY += (e.touches[0].clientX - lastX) * 0.008;
    rotX += (e.touches[0].clientY - lastY) * 0.008;
    lastX = e.touches[0].clientX; lastY = e.touches[0].clientY;
    e.preventDefault();
  }, { passive: false });
  canvas.addEventListener('touchend', e => {
    const t = e.changedTouches[0];
    const rect = canvas.getBoundingClientRect();
    const h = getHit(t.clientX - rect.left, t.clientY - rect.top);
    if (h) {
      const node = TREE_NODES.find(n => n.id === h);
      if (node && node.ch) {
        const target = document.getElementById(node.ch);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => openChapter(node.ch), 350);
        }
      }
    }
  });

  window.addEventListener('resize', () => { resizeCanvas(); drawTree(); });
}

let animRunning = true;
function animate() {
  if (!dragging) rotY += 0.003;
  drawTree();
  if (animRunning) requestAnimationFrame(animate);
}

/* ──────────────── SCROLL REVEAL ──────────────────── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ──────────────── NAV SCROLL ──────────────────────── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  nav.style.borderBottomColor = window.scrollY > 50
    ? 'var(--line-2)' : 'var(--line)';
}, { passive: true });

/* ──────────────── KEYBOARD ────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.ch-card.open').forEach(c => c.classList.remove('open'));
  }
});

/* ──────────────── INIT ────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildTOC();
  buildChapters();
  updateProgress();
  state.completed.forEach(id => syncDoneUI(id));

  initCanvas();
  setTimeout(initReveal, 100);
  animate();
});
