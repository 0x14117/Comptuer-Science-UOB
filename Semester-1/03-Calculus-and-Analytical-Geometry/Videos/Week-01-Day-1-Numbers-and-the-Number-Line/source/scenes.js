// Calculus (MTH1212) Week 1 Day 1: Numbers and the Number Line
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

// Number line from -5 to 5, centred. Returns x for a value.
function numberLine(s, u, y, at) {
  const L = s.safe.w * 0.8, x0 = s.cx - L / 2, step = L / 10;
  const X = (v) => x0 + (v + 5) * step;
  s.arrow([x0 - u * 3, y], [x0 + L + u * 3, y], { head: 'both', at });
  for (let v = -5; v <= 5; v++) {
    s.line([[X(v), y - u * 1.5], [X(v), y + u * 1.5]], { at });
    s.text(String(v).replace('-', '−'), { x: X(v), y: y + u * 5.5, size: u * 5.5, at });
  }
  return X;
}

export default {
  intro(s) {
    const u = U(s);
    s.title('Numbers and the Number Line', { y: s.safe.top + s.safe.h * 0.1, size: u * 9, at: -1 });
    const lx = s.cx - u * 45, rx = s.cx + u * 45;
    s.path('M -180 120 Q -60 100 0 0 T 180 -120', { x: lx, y: s.cy + u * 6, color: 'orange', at: -1 });
    s.circle({ id: 'dot', x: lx, y: s.cy + u * 6, r: u * 1.8, fill: '#f6d66b', at: -1 });
    s.text('How steep, right here?', { x: lx, y: s.cy + u * 30, size: u * 5, at: '#steep' });
    s.path('M -160 -100 L 160 -100 L 160 100 Q 0 160 -160 100 Z', { x: rx, y: s.cy + u * 2, color: 'green', fillStyle: 'hachure', fill: 'rgba(120,200,140,.35)', at: '#field' });
    s.text('How big, exactly?', { x: rx, y: s.cy + u * 30, size: u * 5, at: '#field' });
    s.text('= Calculus', { y: s.safe.bottom - u * 4, size: u * 6, color: 'accent', at: 'calculus' });
  },

  kinds(s) {
    const u = U(s);
    s.camera([]);
    const cx = s.cx - u * 18, cy = s.cy - u * 3;
    const rings = [
      ['REAL', '#real', 'ink', 0.98, 0.96], ['RATIONAL  1/2', '#rat', 'blue', 0.74, 0.8], ['INTEGERS  −4', '#int', 'green', 0.56, 0.64],
      ['WHOLE  0', '#whole', 'orange', 0.38, 0.48], ['NATURAL  1, 2, 3', 0.2, 'purple', 0.22, 0.3],
    ];
    const W = s.safe.w * 0.72, H = s.safe.h * 0.8;
    rings.forEach(([label, at, color, fw, fh]) => {
      const w = W * fw, h = H * fh;
      s.box('', { x: cx, y: cy + (H - h) / 2 - u * 1, w, h, color, at, border: true, overlap: true, sfx: false });
      s.text(label, { x: cx, y: cy + (H - h) / 2 - h / 2 + u * 4, size: u * 5.5, color, at, bold: true });
    });
    s.box('IRRATIONAL\nπ, √2', { x: s.cx + u * 62, y: s.cy, size: u * 5, color: 'red', at: '#irr' });
  },

  line(s) {
    const u = U(s);
    const X = numberLine(s, u, s.cy, 0.2);
    s.arrow([s.cx - u * 20, s.cy - u * 22], [s.cx + u * 30, s.cy - u * 22], { label: 'bigger', color: 'accent', at: '#right' });
    s.circle({ x: X(-1), y: s.cy, r: u * 2, fill: '#9fd3ff', at: 'minus one#1' });
    s.circle({ x: X(-4), y: s.cy, r: u * 2, fill: '#ff9b8f', at: 'minus one#1' });
    s.text('−1 > −4', { y: s.cy + u * 22, size: u * 8, color: 'accent', at: 'minus one#1' });
    s.text('−1 °C is warmer than −4 °C', { y: s.cy + u * 34, size: u * 5, color: 'muted', at: '#temp' });
  },

  walk(s) {
    const u = U(s);
    s.camera([]);
    const X = numberLine(s, u, s.cy + u * 4, 0.1);
    s.circle({ x: X(2), y: s.cy + u * 4, r: u * 2, fill: '#9fd3ff', at: '#ex' });
    s.arrow([X(2), s.cy - u * 4], [X(-3), s.cy - u * 4], { bend: 0.4, label: '5 steps left', color: 'orange', at: 'walk five' });
    s.circle({ x: X(-3), y: s.cy + u * 4, r: u * 2, fill: '#f6d66b', at: 'land' });
    s.text('2 − 5 = −3', { x: s.cx - u * 40, y: s.safe.top + u * 6, size: u * 7, at: '#ex' });
    s.text('5 − (−3) = 8', { x: s.cx + u * 40, y: s.safe.top + u * 6, size: u * 7, color: 'accent', at: '#debt' });
    s.text('crossing out a debt makes you richer', { y: s.safe.bottom - u * 8, size: u * 5, color: 'muted', at: '#debt' });
  },

  signs(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.box('same signs → +', { x: xs[0], y: s.cy - u * 12, size: u * 7, color: 'green', at: 0.2 });
    s.text('(+)(+) = +\n(−)(−) = +', { x: xs[0], y: s.cy + u * 10, size: u * 6, font: 'mono', at: '#same' });
    s.box('different signs → −', { x: xs[1], y: s.cy - u * 12, size: u * 7, color: 'red', at: '#diff' });
    s.text('(+)(−) = −\n(−)(+) = −', { x: xs[1], y: s.cy + u * 10, size: u * 6, font: 'mono', at: '#diff' });
    s.text('(−4) × (−5) = 20', { y: s.safe.bottom - u * 6, size: u * 7, color: 'accent', at: 'twenty' });
  },

  bodmas(s) {
    const u = U(s);
    s.text('3 + 4 × 2 = ?', { y: s.safe.top + u * 6, size: u * 9, font: 'mono', at: 0.2 });
    s.text('14 ✗', { x: s.cx - u * 50, y: s.safe.top + u * 22, size: u * 7, color: 'red', at: '#wrong' });
    const xs = s.row(4, { width: s.safe.w * 0.8 });
    [['B', 'Brackets', '#b'], ['O', 'Orders (powers)', '#o'], ['DM', 'Divide, Multiply', '#dm'], ['AS', 'Add, Subtract', '#as']].forEach(([l, n, at], i) => {
      s.box(l, { id: `b${i}`, x: xs[i], y: s.cy + u * 6, size: u * 10, color: ['purple', 'blue', 'green', 'orange'][i], minW: u * 22, at });
      s.text(n, { x: xs[i], y: s.cy + u * 22, size: u * 4.2, color: 'muted', at });
      if (i) s.arrow(`b${i - 1}`, `b${i}`, { at });
    });
    s.text('3 + 8 = 11 ✓', { x: s.cx + u * 50, y: s.safe.top + u * 22, size: u * 7, color: 'green', at: '#right2' });
  },

  summary(s) {
    const u = U(s);
    s.list([{ text: 'each kind of number sits inside the next', icon: 'layers', at: 0.2 }, { text: 'bigger is to the *right*', icon: 'arrow-right', at: 'bigger' },
      { text: 'same signs → *positive*', icon: 'plus', at: 'same' }, { text: '*brackets* come first', icon: 'parentheses', at: 'brackets' }],
      { x: s.cx - u * 55, y: s.cy - u * 26, size: u * 6, card: false });
  },
};
