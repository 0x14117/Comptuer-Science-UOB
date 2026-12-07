// Calculus and Analytical Geometry Week 1 Day 4: Practice, two kinds of stuck
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('Two Kinds of Stuck', { y: s.safe.top + s.safe.h * 0.08, size: u * 9, at: -1 });
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.box('Zarak: stuck on signs', { x: xs[0], y: s.cy - u * 4, size: u * 6, color: 'blue', at: 0.4 });
    s.box('Sana: stuck on stories', { x: xs[1], y: s.cy - u * 4, size: u * 6, color: 'purple', at: '#sana' });
    s.text('"word problems make my head go white"', { y: s.cy + u * 22, size: u * 6, font: 'hand', color: 'accent', at: '#words' });
  },

  book(s) {
    const u = U(s);
    s.camera([]);
    const W = u * 144, H = u * 18, x0 = s.cx - W / 2, y = s.cy + u * 6;
    s.text('Laila\'s book: 1/3 Monday, 1/4 Tuesday, 50 pages left', { y: s.safe.top + u * 6, size: u * 6, at: 0.3 });
    s.box('', { x: s.cx, y, w: W, h: H, color: 'ink', at: '#draw' });
    s.box('Mon 1/3', { x: x0 + W * (4 / 24), y, w: W / 3 - u * 2, h: H - u * 4, size: u * 5, color: 'blue', at: '#cut', overlap: true });
    s.box('Tue 1/4', { x: x0 + W * (1 / 3) + W / 8, y, w: W / 4 - u * 2, h: H - u * 4, size: u * 5, color: 'green', at: '#cut', overlap: true });
    s.box('50 pages', { x: x0 + W * (7 / 12) + W * (5 / 24), y, w: W * 5 / 12 - u * 2, h: H - u * 4, size: u * 5, color: 'orange', at: 'shaded', overlap: true });
    s.text('how long is the book?', { y: s.cy + u * 30, size: u * 6, font: 'hand', color: 'accent', at: '#left' });
  },

  solve(s) {
    const u = U(s);
    s.camera([]);
    s.text('1 − 1/3 − 1/4 = 12/12 − 4/12 − 3/12 = 5/12', { y: s.cy - u * 24, size: u * 6.5, font: 'mono', at: '#frac' });
    s.text('5/12 of the book = 50 pages', { y: s.cy - u * 8, size: u * 7, font: 'mono', color: 'orange', at: '#fifty' });
    s.text('1/12 = 10 pages', { y: s.cy + u * 8, size: u * 7, font: 'mono', color: 'blue', at: '#twelfth' });
    s.text('whole book = 120 pages', { y: s.cy + u * 26, size: u * 9, color: 'green', at: '#total' });
  },

  signs(s) {
    const u = U(s);
    s.camera([]);
    s.text('x² − 3x − 10', { y: s.safe.top + u * 6, size: u * 10, font: 'mono', at: 0.2 });
    s.text('× → −10: one +, one −', { x: s.cx - u * 40, y: s.cy - u * 10, size: u * 6.5, color: 'blue', at: '#mult' });
    s.text('+ → −3: the bigger one is −', { x: s.cx + u * 40, y: s.cy - u * 10, size: u * 6.5, color: 'purple', at: '#add' });
    s.text('−5 and +2', { y: s.cy + u * 8, size: u * 9, font: 'mono', color: 'accent', at: '#pair' });
    s.text('(x + 2)(x − 5) = x² + 2x − 5x − 10 ✓', { y: s.cy + u * 26, size: u * 6.5, font: 'mono', color: 'green', at: '#check' });
  },

  how(s) {
    const u = U(s);
    s.camera([]);
    s.list([
      { text: 'in order: 🟢 → 🟡 → 🟠 → 🔴', icon: 'list-ordered', at: '#order' },
      { text: 'every step on its own line', icon: 'pencil-line', at: '#lines' },
      { text: 'check: put a number in', icon: 'circle-check', at: '#check2' },
      { text: 'stuck 10 minutes? only that hint', icon: 'lightbulb', at: '#hint' },
    ], { x: s.cx - u * 60, y: s.cy - u * 22, size: u * 6.5, card: false });
  },

  summary(s) {
    const u = U(s);
    s.camera([]);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.icon('pencil-ruler', { x: xs[0], y: s.cy - u * 6, size: u * 18, color: 'blue', label: 'Zarak: draws it', at: 0.3 });
    s.icon('diff', { x: xs[1], y: s.cy - u * 6, size: u * 18, color: 'purple', label: 'Sana: watches the signs', at: '#recap' });
    s.text('strong in different places', { y: s.cy + u * 28, size: u * 7, font: 'hand', color: 'accent', at: '#recap' });
  },
};
