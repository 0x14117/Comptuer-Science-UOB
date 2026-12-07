// Probability and Statistics (ST1213) Week 1 Day 2: Populations and Samples
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.title('Populations and Samples', { y: s.safe.top + s.safe.h * 0.08, size: u * 9, at: -1 });
    s.icon('cooking-pot', { x: s.cx - u * 35, y: s.cy + u * 4, size: u * 24, color: 'orange', label: 'the whole pot', at: 0.3 });
    s.icon('rotate-cw', { x: s.cx - u * 35, y: s.cy - u * 20, size: u * 9, color: 'muted', at: '#stir' });
    s.icon('utensils', { x: s.cx + u * 35, y: s.cy + u * 4, size: u * 16, color: 'blue', label: 'one spoonful', at: '#spoon' });
    s.arrow([s.cx - u * 14, s.cy], [s.cx + u * 20, s.cy], { at: '#spoon' });
  },

  population(s) {
    const u = U(s);
    s.camera([]);
    s.circle({ id: 'pop', x: s.cx - u * 20, y: s.cy, r: u * 34, color: 'blue', label: '', at: 0.2 });
    s.text('POPULATION: everyone', { x: s.cx - u * 20, y: s.cy - u * 24, size: u * 4.8, color: 'blue', at: 0.2 });
    s.circle({ x: s.cx - u * 12, y: s.cy + u * 6, r: u * 11, color: 'orange', at: '#sample', overlap: true });
    s.text('SAMPLE', { x: s.cx - u * 12, y: s.cy + u * 6, size: u * 4.5, color: 'orange', at: '#sample' });
    s.box('census: ask every case', { x: s.cx + u * 52, y: s.cy - u * 12, size: u * 4.8, color: 'blue', at: '#census' });
    s.box('survey: ask a sample', { x: s.cx + u * 52, y: s.cy + u * 10, size: u * 4.8, color: 'orange', at: '#survey' });
  },

  param(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.box('Population → Parameter', { x: xs[0], y: s.cy - u * 8, size: u * 6, color: 'blue', at: 0.3 });
    s.text('average height of ALL students', { x: xs[0], y: s.cy + u * 8, size: u * 4.5, color: 'muted', at: 0.3 });
    s.box('Sample → Statistic', { x: xs[1], y: s.cy - u * 8, size: u * 6, color: 'orange', at: '#stat' });
    s.text('average of the 60 we measured', { x: xs[1], y: s.cy + u * 8, size: u * 4.5, color: 'muted', at: '#stat' });
    s.text('P ↔ P     S ↔ S', { y: s.safe.bottom - u * 6, size: u * 8, font: 'hand', color: 'accent', at: '#trick' });
  },

  random(s) {
    const u = U(s);
    const names = ['1 Gul', '2 Bahar', '3 Kala', '4 Spotty', '5 Little One', '6 Brownie'];
    s.list(names.map((n, i) => ({ text: n, color: [1, 3, 5].includes(i) ? 'accent' : 'ink' })), { x: s.safe.left + u * 10, y: s.cy - u * 28, size: u * 5, card: false, at: '#list', stagger: 0.25 });
    s.icon('dice-4', { x: s.cx + u * 20, y: s.cy - u * 8, size: u * 18, color: 'orange', label: 'roll: 4, 2, 6', at: '#die' });
    s.text('random = fair', { x: s.cx + u * 20, y: s.cy + u * 24, size: u * 7, font: 'hand', color: 'accent', at: '#fair' });
    s.text('stir the pot', { x: s.cx + u * 20, y: s.safe.top + u * 2, size: u * 5, color: 'muted', at: 0.3 });
  },

  methods(s) {
    const u = U(s);
    const cells = s.grid(2, 2, { gap: u * 4 });
    const m = [['Systematic', 'every 10th customer', 'list-ordered', 'blue', '#sys'], ['Stratified', 'some from each group', 'layers', 'green', '#strat'],
      ['Cluster', 'some whole villages', 'map-pin', 'purple', '#clus'], ['Convenience ✗', 'your friends: not fair', 'users', 'red', '#conv']];
    m.forEach(([t, note, icon, color, at], i) => {
      const c = cells[i];
      const b = s.box(t, { x: c.x, y: c.y - u * 4, size: u * 6, icon, color, at: i ? at : 0.3 });
      s.text(note, { x: c.x, y: b.bottom + u * 2, valign: 'top', size: u * 4.5, color: 'muted', at: i ? at : 0.3 });
    });
  },

  bias(s) {
    const u = U(s);
    s.text('Bias: same wrong way, every time', { y: s.safe.top + u * 4, size: u * 6, at: 0.2 });
    s.icon('phone', { x: s.cx - u * 45, y: s.cy, size: u * 16, color: 'blue', label: 'telephone books', at: '#phone' });
    s.icon('landmark', { x: s.cx, y: s.cy, size: u * 16, color: 'orange', label: 'only richer families', at: '#rich' });
    s.number(2000000, { x: s.cx + u * 48, y: s.cy - u * 4, size: u * 8, suffix: '', at: 'million' });
    s.text('answers, still WRONG', { x: s.cx + u * 48, y: s.cy + u * 10, size: u * 5, color: 'red', at: 'wrong' });
    s.text('bigger sample ≠ less bias', { y: s.safe.bottom - u * 4, size: u * 6, font: 'hand', color: 'accent', at: '#bigger' });
  },

  leading(s) {
    const u = U(s);
    s.text('Leading question ✗', { x: s.cx, y: s.cy - u * 26, size: u * 6, color: 'red', at: '#q' });
    s.text('"Should the *beautiful old* walnut tree be protected?"', { y: s.cy - u * 12, size: u * 5.5, font: 'hand', at: '#tree' });
    s.text('Neutral question ✓', { x: s.cx, y: s.cy + u * 8, size: u * 6, color: 'green', at: '#neutral' });
    s.text('"Should we save the walnut tree, or cut it down?"', { y: s.cy + u * 22, size: u * 5.5, font: 'hand', at: '#neutral' });
  },

  summary(s) {
    const u = U(s);
    s.list([{ text: 'sample = a spoonful of the population', icon: 'utensils', at: 0.2 }, { text: 'choose at *random*', icon: 'dice-5', at: 'random' },
      { text: 'watch for *bias*', icon: 'eye', at: 'bias' }], { x: s.cx - u * 50, y: s.cy - u * 18, size: u * 6.5, card: false });
  },
};
