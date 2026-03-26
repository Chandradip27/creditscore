/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Base ── */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #0d0d0f;
  color: #e8e8e8;
  min-height: 100vh;
  padding: 2rem 1rem 4rem;
}

/* ── Container ── */
.container {
  max-width: 700px;
  margin: 0 auto;
}

/* ── Header ── */
.header {
  text-align: center;
  margin-bottom: 2rem;
}
.header-icon {
  font-size: 36px;
  margin-bottom: 10px;
}
h1 {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: #fff;
}
.subtitle {
  font-size: 13px;
  color: #666;
  margin-top: 6px;
}

/* ── Card ── */
.card {
  background: #18181b;
  border: 1px solid #2a2a2e;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 20px;
}

/* ── Section label ── */
.section-label {
  display: block;
  font-size: 10px;
  font-weight: 600;
  color: #555;
  letter-spacing: .12em;
  text-transform: uppercase;
  margin-bottom: 12px;
}

/* ── Grids ── */
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
.grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 14px; }

/* ── Fields ── */
.field label {
  display: block;
  font-size: 11px;
  color: #666;
  margin-bottom: 5px;
}
.field input {
  width: 100%;
  padding: 9px 12px;
  font-size: 13px;
  background: #0d0d0f;
  border: 1px solid #2a2a2e;
  border-radius: 8px;
  color: #e8e8e8;
  transition: border-color .15s;
}
.field input:focus {
  outline: none;
  border-color: #6c63ff;
}

/* ── Toggles ── */
.toggle-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: #0d0d0f;
  border: 1px solid #2a2a2e;
  border-radius: 8px;
}
.toggle-row span { font-size: 13px; color: #aaa; flex: 1; }

.toggle { position: relative; width: 36px; height: 20px; flex-shrink: 0; }
.toggle input { opacity: 0; width: 0; height: 0; }
.slider-t {
  position: absolute; inset: 0;
  background: #2a2a2e;
  border-radius: 10px;
  cursor: pointer;
  transition: .2s;
}
.slider-t::before {
  content: '';
  position: absolute;
  width: 16px; height: 16px;
  left: 2px; top: 2px;
  border-radius: 50%;
  background: #555;
  transition: .2s;
}
.toggle input:checked + .slider-t { background: #ff4e4e44; }
.toggle input:checked + .slider-t::before {
  background: #ff4e4e;
  transform: translateX(16px);
}

/* ── Button ── */
.btn {
  width: 100%;
  margin-top: 20px;
  padding: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  background: linear-gradient(135deg, #6c63ff, #9b5de5);
  color: #fff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: opacity .15s, transform .1s;
}
.btn:hover  { opacity: .9; }
.btn:active { transform: scale(.98); }

/* ── Result card ── */
.result-card {
  background: #18181b;
  border: 1px solid #2a2a2e;
  border-radius: 16px;
  overflow: hidden;
  display: none;
  margin-bottom: 20px;
  animation: fadeIn .3s ease;
}
@keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }

.result-header {
  padding: 20px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #2a2a2e;
}
.score-label { font-size: 11px; color: #555; margin-bottom: 4px; }
.score-num   { font-size: 48px; font-weight: 700; color: #fff; line-height: 1; }

.risk-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 6px 16px;
  border-radius: 20px;
}

/* ── Progress bar ── */
.bar-wrap {
  height: 4px;
  background: #2a2a2e;
}
.bar-fill {
  height: 4px;
  width: 0%;
  transition: width .6s ease;
}

/* ── Breakdown ── */
.breakdown {
  padding: 16px 22px;
  border-bottom: 1px solid #2a2a2e;
}
.breakdown-title {
  font-size: 10px;
  color: #555;
  text-transform: uppercase;
  letter-spacing: .1em;
  margin-bottom: 10px;
}
.brow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #aaa;
  padding: 5px 0;
  border-bottom: 1px solid #1e1e21;
}
.brow:last-child { border: none; }
.bval { font-weight: 600; font-size: 13px; }
.pos  { color: #4ade80; }
.neg  { color: #f87171; }
.neu  { color: #666; }

/* ── Reasoning ── */
.reasoning {
  padding: 14px 22px;
  font-size: 13px;
  color: #777;
  line-height: 1.6;
  border-bottom: 1px solid #2a2a2e;
}

/* ── JSON block ── */
.json-block { padding: 14px 22px; background: #0d0d0f; }
.json-title {
  font-size: 10px;
  color: #444;
  text-transform: uppercase;
  letter-spacing: .1em;
  margin-bottom: 8px;
}
.json-block pre {
  font-family: 'Menlo', 'Fira Code', 'Consolas', monospace;
  font-size: 12px;
  color: #6c63ff;
  white-space: pre-wrap;
  word-break: break-all;
  line-height: 1.6;
}

/* ── Footer ── */
footer {
  text-align: center;
  font-size: 11px;
  color: #333;
  padding-top: 10px;
}

/* ── Responsive ── */
@media (max-width: 520px) {
  .grid3 { grid-template-columns: 1fr 1fr; }
  .grid2 { grid-template-columns: 1fr; }
}
