// Probability and Statistics Week 1 Day 3: Data lab, the flock book
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('The Flock Book', { y: s.safe.top + s.safe.h * 0.08, size: u * 9, at: -1 });
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.icon('book-open', { x: xs[0], y: s.cy - u * 4, size: u * 20, color: 'orange', label: '40 years ago: 12 lambs', at: '#old' });
    s.icon('notebook-pen', { x: xs[1], y: s.cy - u * 4, size: u * 20, color: 'green', label: 'this spring: 20 lambs', at: '#new' });
    s.text('month · sex · colour · weight · twin', { y: s.cy + u * 30, size: u * 6, font: 'mono', color: 'accent', at: '#cols' });
  },

  cases(s) {
    const u = U(s);
    s.camera([]);
    s.box('1 lamb = 1 case', { y: s.safe.top + u * 6, size: u * 7, color: 'blue', at: 0.2 });
    s.text('12 cases  |  20 cases', { y: s.cy - u * 12, size: u * 7, font: 'mono', at: '#count' });
    const xs = s.row(2, { width: s.safe.w * 0.66 });
    s.box('CATEGORICAL\nmonth, sex, colour, twin', { x: xs[0], y: s.cy + u * 14, size: u * 5.5, color: 'purple', at: '#cat' });
    s.box('NUMERICAL\nweight (continuous)', { x: xs[1], y: s.cy + u * 14, size: u * 5.5, color: 'green', at: '#num' });
  },

  tally(s) {
    const u = U(s);
    s.camera([]);
    const rows = [['white', 9], ['black', 4], ['brown', 4], ['spotted', 3]];
    rows.forEach(([c, n], i) => {
      const y = s.cy - u * 24 + i * u * 13;
      s.text(c, { x: s.cx - u * 50, y, size: u * 6, align: 'left', at: '#stroke' });
      s.text('||||/  '.repeat(Math.floor(n / 5)) + '|'.repeat(n % 5), { x: s.cx - u * 10, y, size: u * 6, align: 'left', font: 'mono', color: 'accent', at: i ? '#five' : '#stroke' });
      s.text(String(n), { x: s.cx + u * 40, y, size: u * 6, font: 'mono', at: '#five' });
    });
    s.text('total = 20 ✓', { x: s.cx + u * 40, y: s.cy + u * 30, size: u * 6.5, color: 'green', at: '#check' });
  },

  compare(s) {
    const u = U(s);
    s.camera([]);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.text('40 years ago', { x: xs[0], y: s.cy - u * 26, size: u * 6, color: 'orange', at: 0.2 });
    s.text('this spring', { x: xs[1], y: s.cy - u * 26, size: u * 6, color: 'green', at: '#now' });
    s.text('1 of 12', { x: xs[0], y: s.cy - u * 10, size: u * 9, font: 'mono', at: 0.4 });
    s.text('10 of 20', { x: xs[1], y: s.cy - u * 10, size: u * 9, font: 'mono', at: '#now' });
    s.text('count ÷ total × 100', { y: s.cy + u * 8, size: u * 6, font: 'mono', color: 'blue', at: '#pct' });
    s.text('≈ 8%', { x: xs[0], y: s.cy + u * 26, size: u * 10, color: 'orange', at: '#result' });
    s.text('50%', { x: xs[1], y: s.cy + u * 26, size: u * 10, color: 'green', at: '#result' });
  },

  careful(s) {
    const u = U(s);
    s.camera([]);
    s.text('Is it real?', { y: s.safe.top + u * 6, size: u * 9, bold: true, at: 0.2 });
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.icon('calendar-x', { x: xs[0], y: s.cy - u * 6, size: u * 18, color: 'orange', label: 'one page = maybe a bad year', at: '#year' });
    s.icon('scale', { x: xs[1], y: s.cy - u * 6, size: u * 18, color: 'red', label: 'old hook scale vs new scale', at: '#scale' });
    s.text('try to break your own result first', { y: s.cy + u * 30, size: u * 6.5, font: 'hand', color: 'accent', at: '#doubt' });
  },

  sample(s) {
    const u = U(s);
    s.camera([]);
    s.text('weigh only 5 of 20', { y: s.safe.top + u * 4, size: u * 7, bold: true, at: 0.2 });
    const xs = s.row(2, { width: s.safe.w * 0.66 });
    s.box('easy sample: 5 lightest', { x: xs[0], y: s.cy - u * 22, size: u * 5.5, color: 'red', at: '#easy' });
    s.text('0 of 5 heavy', { x: xs[0], y: s.cy - u * 4, size: u * 8, color: 'red', at: '#easy' });
    s.box('random: 5 slips from a cup', { x: xs[1], y: s.cy - u * 22, size: u * 5.5, color: 'green', at: '#slips' });
    s.text('3 of 5 heavy = 60%', { x: xs[1], y: s.cy - u * 4, size: u * 8, color: 'green', at: '#random' });
    s.text('the whole spring flock: 50%', { y: s.cy + u * 24, size: u * 6, color: 'accent', at: '#random' });
  },

  summary(s) {
    const u = U(s);
    s.list([
      { text: 'neat tables with a ruler', icon: 'table', at: 0.3 },
      { text: 'always check the total', icon: 'circle-check', at: 'checked' },
      { text: 'different sizes → percentages', icon: 'percent', at: 'percentages' },
      { text: 'a random sample, not the easy one', icon: 'shuffle', at: '#recap' },
    ], { x: s.cx - u * 50, y: s.cy - u * 18, size: u * 6, card: false });
  },
};
