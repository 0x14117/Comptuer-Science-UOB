// The Thinking Room Week 1 Day 2: What Is an Argument?
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.title('What Is an Argument?', { y: s.safe.top + s.safe.h * 0.08, size: u * 9, at: -1 });
    s.box('"Cricket is the best!"', { x: s.cx - u * 40, y: s.cy - u * 4, size: u * 5.5, color: 'blue', at: 0.3 });
    s.box('"Football is the best!"', { x: s.cx + u * 40, y: s.cy + u * 6, size: u * 5.5, color: 'orange', at: '#football' });
    s.text('= two goats pushing heads', { y: s.safe.bottom - u * 6, size: u * 6, font: 'hand', color: 'accent', at: '#goats' });
  },

  wall(s) {
    const u = U(s);
    s.camera([]);
    const y = s.cy + u * 24;
    s.text('argument = reasons + an idea', { y: s.cy - u * 20, size: u * 7, bold: true, at: 0.2 });
    [-1, 0, 1].forEach((i) => s.box('premise', { x: s.cx + i * u * 30, y, w: u * 28, h: u * 12, size: u * 5, color: 'blue', at: '#premise', overlap: true }));
    s.box('conclusion', { x: s.cx, y: y - u * 14, w: u * 34, h: u * 12, size: u * 5, color: 'orange', at: '#conclusion', overlap: true });
    s.text('reasons (stones at the bottom)', { x: s.cx, y: y + u * 12, size: u * 4.5, color: 'muted', at: '#premise' });
    s.text('the idea on top', { x: s.cx + u * 48, y: y - u * 14, size: u * 4.5, color: 'muted', at: '#conclusion' });
    s.text('An argument is a wall', { y: s.safe.top + u * 6, size: u * 7, font: 'hand', at: '#wall' });
  },

  sheep(s) {
    const u = U(s);
    s.list([{ text: 'Premise 1: all Baba\'s sheep come home before dark', at: 0.3 }, { text: 'Premise 2: it is now dark', at: '#p2' },
      { text: 'Conclusion: so all the sheep are home', at: '#c', color: 'accent' }], { x: s.safe.left + u * 6, y: s.cy - u * 18, size: u * 5.5, bullet: 'number', card: false });
  },

  weak(s) {
    const u = U(s);
    s.text('"Cricket is the best!"', { y: s.cy - u * 16, size: u * 7, at: 0.3 });
    s.text('only a top stone: NOT an argument', { y: s.cy - u * 4, size: u * 5, color: 'red', at: '#only' });
    s.text('"Cricket is the best, because I like it."', { y: s.cy + u * 14, size: u * 6, at: '#weak' });
    s.text('one weak stone', { y: s.cy + u * 26, size: u * 5, color: 'orange', at: '#weak' });
  },

  words(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.box('conclusion coming', { x: xs[0], y: s.cy - u * 16, size: u * 6, color: 'orange', at: 0.3 });
    s.list(['so', 'therefore', "that's why"], { x: xs[0] - u * 12, y: s.cy - u * 4, size: u * 6, card: false, at: '#so', stagger: 0.5 });
    s.box('premise coming', { x: xs[1], y: s.cy - u * 16, size: u * 6, color: 'blue', at: '#because' });
    s.list(['because', 'since', 'as'], { x: xs[1] - u * 12, y: s.cy - u * 4, size: u * 6, card: false, at: '#because', stagger: 0.5 });
  },

  summary(s) {
    const u = U(s);
    s.text('"Why do you think that?"', { y: s.cy - u * 8, size: u * 10, font: 'hand', at: 0.3 });
    s.text('talk about the premises, not the shouting', { y: s.cy + u * 14, size: u * 5.5, color: 'muted', at: '#recap' });
  },
};
