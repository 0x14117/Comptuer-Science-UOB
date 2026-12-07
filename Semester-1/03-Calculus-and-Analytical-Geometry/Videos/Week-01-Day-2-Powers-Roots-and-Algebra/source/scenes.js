// Calculus (MTH1212) Week 1 Day 2: Powers, Roots and Algebra
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('Powers, Roots and Algebra', { y: s.safe.top + s.safe.h * 0.06, size: u * 8, at: -1 });
    const levels = [1, 2, 4, 8];
    levels.forEach((n, row) => {
      const y = s.safe.top + u * 22 + row * u * 13;
      const at = row === 0 ? 0.4 : row === 1 ? '#two' : '#double';
      s.quiet();
      for (let i = 0; i < n; i++) {
        const x = s.cx - u * 30 + (i - (n - 1) / 2) * u * 9;
        s.circle({ x, y, r: u * 2.6, fill: ['#f6d66b', '#9fd3ff', '#b8f2c6', '#c9a0ff'][row], at, sfx: i === 0 });
      }
      s.text(String(n), { x: s.cx + u * 20, y, size: u * 6, at });
    });
    s.text('day 10: 2¹⁰ = 1024', { x: s.cx + u * 52, y: s.cy + u * 12, size: u * 7, color: 'accent', at: '#ten' });
  },

  power(s) {
    const u = U(s);
    s.text('2⁵ = 2 × 2 × 2 × 2 × 2 = 32', { id: 'p', y: s.cy - u * 10, size: u * 10, at: 0.3 });
    s.text('base', { x: s.cx - u * 62, y: s.cy + u * 14, size: u * 6, color: 'blue', at: '#base' });
    s.arrow([s.cx - u * 62, s.cy + u * 8], [s.cx - u * 62, s.cy - u * 2], { color: 'blue', at: '#base' });
    s.text('index: how many 2s', { x: s.cx - u * 30, y: s.cy - u * 32, size: u * 6, color: 'orange', at: '#index' });
    s.arrow([s.cx - u * 40, s.cy - u * 27], [s.cx - u * 54, s.cy - u * 19], { color: 'orange', at: '#index' });
  },

  laws(s) {
    const u = U(s);
    const rows = [['multiply → add', 'aᵐ × aⁿ = aᵐ⁺ⁿ', '2³ × 2⁴ = 2⁷', 0.3], ['divide → subtract', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ', '2⁵ ÷ 2² = 2³', '#sub'], ['power of a power → multiply', '(aᵐ)ⁿ = aᵐⁿ', '(2³)² = 2⁶', '#mul']];
    rows.forEach(([name, rule, ex, at], i) => {
      const y = s.cy - u * 24 + i * u * 22;
      s.text(name, { x: s.safe.left + u * 4, y, align: 'left', size: u * 5.5, color: ['green', 'blue', 'orange'][i], at });
      s.text(rule, { x: s.cx + u * 10, y, size: u * 7, at });
      s.text(ex, { x: s.cx + u * 60, y, size: u * 6, color: 'muted', at: i === 0 ? '#add' : at });
    });
  },

  zero(s) {
    const u = U(s);
    const xs = s.row(7, { width: s.safe.w * 0.9 });
    const p = ['2³', '2²', '2¹', '2⁰', '2⁻¹', '2⁻²', '2⁻³'], v = ['8', '4', '2', '1', '½', '¼', '⅛'];
    p.forEach((t, i) => {
      const at = i < 3 ? '#pattern' : i === 3 ? '#zero' : '#neg';
      s.text(t, { x: xs[i], y: s.cy - u * 12, size: u * 7, at: i === 0 ? 0.3 : at });
      s.text(v[i], { x: xs[i], y: s.cy + u * 6, size: u * 8, color: i === 3 ? 'accent' : 'ink', at: i === 0 ? 0.3 : at });
      if (i) s.text('÷2', { x: (xs[i] + xs[i - 1]) / 2, y: s.cy + u * 20, size: u * 4, color: 'muted', at });
    });
    s.text('a⁻ⁿ = 1 / aⁿ   (still positive!)', { y: s.safe.bottom - u * 4, size: u * 6, color: 'accent', at: '#neg' });
  },

  roots(s) {
    const u = U(s);
    s.text('√25 = 5', { x: s.cx - u * 40, y: s.cy - u * 12, size: u * 12, at: 0.3 });
    s.text('because 5 × 5 = 25', { x: s.cx - u * 40, y: s.cy + u * 6, size: u * 5, color: 'muted', at: '#sq' });
    s.text('√12 = √(4 × 3) = 2√3', { x: s.cx + u * 38, y: s.cy - u * 12, size: u * 7, color: 'accent', at: '#surd' });
    s.text('a surd: keep the root', { x: s.cx + u * 38, y: s.cy + u * 6, size: u * 5, color: 'muted', at: '#surd' });
  },

  careful(s) {
    const u = U(s);
    s.icon('triangle-alert', { x: s.safe.left + u * 10, y: s.safe.top + u * 8, size: u * 10, color: 'red', at: 0.2 });
    s.text('√9 + √16 = 3 + 4 = 7', { y: s.cy - u * 18, size: u * 9, at: '#plus' });
    s.text('√(9 + 16) = √25 = 5', { y: s.cy + u * 4, size: u * 9, at: '#sum' });
    s.text('7 ≠ 5', { y: s.cy + u * 24, size: u * 8, color: 'red', at: '#sum' });
    s.text('split √ over × , never over +', { y: s.safe.top + u * 2, size: u * 6, color: 'accent', at: 'split' });
  },

  summary(s) {
    const u = U(s);
    s.list([{ text: 'power = repeated multiplying', icon: 'x', at: 0.2 }, { text: 'multiply → add indices, divide → subtract', icon: 'plus', at: 'add' },
      { text: 'a⁰ = 1, a⁻ⁿ = 1/aⁿ', icon: 'circle', at: 'zero' }, { text: 'never split a root over +', icon: 'triangle-alert', at: 'never' }],
      { x: s.cx - u * 55, y: s.cy - u * 24, size: u * 6, card: false });
  },
};
