// Calculus and Analytical Geometry Week 1 Day 3: Problem class, Baba's grazing shares
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title("Baba's Grazing Shares", { y: s.safe.top + s.safe.h * 0.08, size: u * 8, at: -1 });
    s.list([
      { text: 'read it twice', icon: 'book-open', at: '#steps' },
      { text: 'try it on paper first', icon: 'pencil', at: '#try' },
      { text: 'find the first line that went different', icon: 'search', at: '#first' },
    ], { x: s.cx - u * 50, y: s.cy - u * 8, size: u * 6.5, card: false, bullet: 'number' });
  },

  story(s) {
    const u = U(s);
    s.camera([]);
    s.text('17 sheep', { y: s.safe.top + u * 4, size: u * 9, color: 'accent', at: 0.2 });
    const xs = s.row(3, { width: s.safe.w * 0.7 });
    [['eldest', '1/2'], ['middle', '1/3'], ['youngest', '1/9']].forEach(([w, f], i) => {
      s.box(`${w}: ${f}`, { x: xs[i], y: s.cy - u * 12, size: u * 6, color: ['blue', 'green', 'purple'][i], at: '#shares' });
    });
    s.text('17 ÷ 2 = 8½  ✗', { y: s.cy + u * 4, size: u * 7, color: 'red', at: '#half' });
    s.text('+ 1 sheep = 18  →  9 + 6 + 2 = 17', { y: s.cy + u * 20, size: u * 7, color: 'green', at: '#eighteen' });
    s.text('one sheep left: she takes it home', { y: s.cy + u * 34, size: u * 5.5, font: 'hand', color: 'accent', at: '#left' });
  },

  why(s) {
    const u = U(s);
    s.camera([]);
    s.text('1/2 + 1/3 + 1/9', { y: s.cy - u * 26, size: u * 9, font: 'mono', at: 0.2 });
    s.text('= 9/18 + 6/18 + 2/18', { y: s.cy - u * 10, size: u * 8, font: 'mono', color: 'blue', at: '#common' });
    s.text('= 17/18', { y: s.cy + u * 6, size: u * 10, font: 'mono', color: 'accent', at: '#sum' });
    s.text('not 1 whole!  1/18 belongs to nobody', { y: s.cy + u * 22, size: u * 6, color: 'red', at: '#gap' });
    s.text('1/18 of 18 = 1 sheep', { y: s.cy + u * 36, size: u * 6.5, font: 'hand', color: 'green', at: '#one' });
  },

  percent(s) {
    const u = U(s);
    s.camera([]);
    const y = s.cy - u * 6, xs = s.row(3, { width: s.safe.w * 0.8 });
    s.box('Rs 350', { x: xs[0], y, size: u * 8, color: 'blue', at: 0.2 });
    s.box('Rs 420', { x: xs[1], y: y - u * 16, size: u * 8, color: 'green', at: '#up' });
    s.box('Rs 336', { x: xs[2], y: y + u * 10, size: u * 8, color: 'red', at: '#end' });
    s.arrow([xs[0] + u * 14, y - u * 4], [xs[1] - u * 14, y - u * 16], { label: '+20% of 350 = +70', at: '#up' });
    s.arrow([xs[1] + u * 14, y - u * 14], [xs[2] - u * 14, y + u * 8], { label: '−20% of 420 = −84', at: '#down' });
    s.text('350 × 1.2 × 0.8 = 336', { y: s.cy + u * 32, size: u * 7, font: 'mono', color: 'accent', at: '#quick' });
  },

  pen(s) {
    const u = U(s);
    s.camera([]);
    const W = u * 70, H = u * 36, x0 = s.cx - u * 75, y0 = s.cy - u * 20;
    s.box('', { x: x0 + W / 2, y: y0 + H / 2, w: W, h: H, color: 'green', at: 0.2 });
    s.text('x', { x: x0 - u * 6, y: y0 + H / 2, size: u * 7, color: 'blue', at: 0.4 });
    s.text('x + 5', { x: x0 + W / 2, y: y0 - u * 6, size: u * 7, color: 'orange', at: '#len' });
    const R = s.cx + u * 40;
    s.text('fence = 4x + 10', { x: R, y: s.cy - u * 16, size: u * 7, font: 'mono', at: '#perim' });
    s.text('area = x² + 5x', { x: R, y: s.cy, size: u * 7, font: 'mono', at: '#area' });
    s.text('x = 8 → 42 m of fence', { x: R, y: s.cy + u * 18, size: u * 6.5, color: 'accent', at: '#eight' });
  },

  factor(s) {
    const u = U(s);
    s.camera([]);
    s.text('x² + 7x + 12', { y: s.safe.top + u * 6, size: u * 9, font: 'mono', at: 0.2 });
    const rows = [['1 × 12', 'add 13', 'muted'], ['2 × 6', 'add 8', 'muted'], ['3 × 4', 'add 7 ✓', 'green']];
    rows.forEach(([a, b, c], i) => {
      s.text(a, { x: s.cx - u * 24, y: s.cy - u * 12 + i * u * 12, size: u * 7, font: 'mono', color: c, at: i === 2 ? '#three' : '#pairs' });
      s.text(b, { x: s.cx + u * 24, y: s.cy - u * 12 + i * u * 12, size: u * 7, color: c, at: i === 2 ? '#three' : '#pairs' });
    });
    s.text('= (x + 3)(x + 4)', { y: s.cy + u * 30, size: u * 9, font: 'mono', color: 'accent', at: '#sides' });
  },

  summary(s) {
    const u = U(s);
    s.list([
      { text: 'fractions: make the bottoms the same', icon: 'pie-chart', at: 0.3 },
      { text: 'a percent of the new price is different', icon: 'percent', at: 0.9 },
      { text: 'expressions: write the words as x', icon: 'square', at: 'compare' },
      { text: 'check a second way', icon: 'circle-check', at: '#recap' },
    ], { x: s.cx - u * 55, y: s.cy - u * 18, size: u * 6, card: false });
  },
};
