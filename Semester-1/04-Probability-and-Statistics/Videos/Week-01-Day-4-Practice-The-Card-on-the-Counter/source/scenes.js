// Probability and Statistics Week 1 Day 4: Practice, the card on the counter
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('The Card on the Counter', { y: s.safe.top + s.safe.h * 0.08, size: u * 9, at: -1 });
    s.box('ARE YOU HAPPY WITH OUR\nEXCELLENT SERVICE?\n☐ YES   ☐ NO', { x: s.cx - u * 40, y: s.cy + u * 2, size: u * 5.5, color: 'yellow', at: '#card' });
    s.text('41 papers: 40 YES, 1 NO', { x: s.cx + u * 44, y: s.cy - u * 6, size: u * 6, font: 'mono', at: '#box' });
    s.text('"98% happy!"', { x: s.cx + u * 44, y: s.cy + u * 12, size: u * 8, font: 'hand', color: 'green', at: '#pct' });
  },

  four(s) {
    const u = U(s);
    s.camera([]);
    s.text("Sir Javed's four questions", { y: s.safe.top + u * 4, size: u * 7, bold: true, at: 0.2 });
    s.list([
      { text: 'Who was asked?', icon: 'users', at: '#who' },
      { text: 'How were they chosen?', icon: 'shuffle', at: '#how' },
      { text: 'What exactly was the question?', icon: 'message-circle-question', at: '#what' },
      { text: 'Who collected the answers?', icon: 'inbox', at: '#collect' },
    ], { x: s.cx - u * 50, y: s.cy - u * 18, size: u * 7, card: false, bullet: 'number' });
  },

  problems(s) {
    const u = U(s);
    s.camera([]);
    const xs = s.row(3, { width: s.safe.w * 0.8 });
    s.icon('hand', { x: xs[0], y: s.cy - u * 10, size: u * 16, color: 'orange', label: 'only volunteers', at: '#self' });
    s.icon('eye', { x: xs[1], y: s.cy - u * 10, size: u * 16, color: 'red', label: 'Chacha watching', at: '#watch' });
    s.icon('message-square-warning', { x: xs[2], y: s.cy - u * 10, size: u * 16, color: 'purple', label: '"excellent" in the question', at: '#word' });
    s.text("like Bibi asking about her food, holding the pot", { y: s.cy + u * 26, size: u * 6, font: 'hand', color: 'accent', at: '#pot' });
  },

  tests(s) {
    const u = U(s);
    s.camera([]);
    s.text('two tests for kinds of data', { y: s.safe.top + u * 4, size: u * 7, bold: true, at: 0.2 });
    const xs = s.row(2, { width: s.safe.w * 0.62 });
    s.box('Can I average it?', { x: xs[0], y: s.cy - u * 18, size: u * 6.5, color: 'blue', at: '#avg' });
    s.text('yes → numerical\nno → categorical', { x: xs[0], y: s.cy + u * 4, size: u * 6, at: '#avg' });
    s.box('Counted or measured?', { x: xs[1], y: s.cy - u * 18, size: u * 6.5, color: 'green', at: '#counted' });
    s.text('counted → discrete\nmeasured → continuous', { x: xs[1], y: s.cy + u * 4, size: u * 6, at: '#counted' });
  },

  fair(s) {
    const u = U(s);
    s.camera([]);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.text('Village A', { x: xs[0], y: s.cy - u * 28, size: u * 7, color: 'blue', at: 0.2 });
    s.text('Village B', { x: xs[1], y: s.cy - u * 28, size: u * 7, color: 'green', at: 0.2 });
    s.text('60 panels', { x: xs[0], y: s.cy - u * 12, size: u * 7, font: 'mono', at: 0.4 });
    s.text('27 panels', { x: xs[1], y: s.cy - u * 12, size: u * 7, font: 'mono', at: 'twenty' });
    s.text('of 240 families', { x: xs[0], y: s.cy + u * 2, size: u * 6, color: 'muted', at: '#but' });
    s.text('of 90 families', { x: xs[1], y: s.cy + u * 2, size: u * 6, color: 'muted', at: '#but' });
    s.text('25%', { x: xs[0], y: s.cy + u * 20, size: u * 11, color: 'blue', at: '#pctab' });
    s.text('30% ✓', { x: xs[1], y: s.cy + u * 20, size: u * 11, color: 'green', at: '#pctab' });
  },

  summary(s) {
    const u = U(s);
    s.camera([]);
    s.list([
      { text: 'ask the four questions', icon: 'list-checks', at: 0.3 },
      { text: 'different sizes → percentages', icon: 'percent', at: 'percentages' },
      { text: 'the way you ask decides the answer', icon: 'message-circle-warning', at: '#recap' },
    ], { x: s.cx - u * 55, y: s.cy - u * 14, size: u * 7, card: false });
  },
};
