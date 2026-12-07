// The Thinking Room Week 1 Day 1: Are You Dreaming Right Now?
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.title('Are You Dreaming Right Now?', { y: s.safe.top + s.safe.h * 0.1, size: u * 9, at: -1 });
    s.icon('flame', { x: s.cx - u * 45, y: s.cy + u * 6, size: u * 18, color: 'orange', label: 'by the fire', at: 0.3 });
    s.icon('monitor', { x: s.cx + u * 10, y: s.cy - u * 2, size: u * 14, color: 'blue', label: 'the lab (a dream)', at: 'lab' });
    s.text('"It felt completely real."', { x: s.cx + u * 10, y: s.cy + u * 24, size: u * 5.5, font: 'hand', at: '#real' });
    s.text('How do you know you\nare not dreaming *now*?', { x: s.cx + u * 52, y: s.cy - u * 4, size: u * 5.5, color: 'accent', at: '#ask' });
  },

  zhuangzi(s) {
    const u = U(s);
    s.text('2,000+ years old', { y: s.safe.top + u * 6, size: u * 6, color: 'muted', at: 0.2 });
    s.icon('user', { x: s.cx - u * 35, y: s.cy, size: u * 18, color: 'blue', label: 'a man?', at: 'Zhuangzi' });
    s.draw({ x: s.cx + u * 35, y: s.cy - u * 4, at: '#butterfly', enter: 'pop', box: { x: 0, y: 0, w: u * 22, h: u * 16 } }, (ctx) => {
      const flap = 0.75 + 0.25 * Math.sin(s.t * 6);
      ctx.fillStyle = '#c9a0ff'; ctx.strokeStyle = '#f2efe4'; ctx.lineWidth = 3;
      for (const side of [-1, 1]) {
        ctx.save(); ctx.scale(side * flap, 1);
        ctx.beginPath(); ctx.ellipse(u * 5, -u * 3, u * 5, u * 4, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(u * 4, u * 3.5, u * 3.5, u * 3, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#3a3a3a'; ctx.beginPath(); ctx.ellipse(0, 0, u * 0.9, u * 6, 0, 0, Math.PI * 2); ctx.fill();
    });
    s.text('a butterfly?', { x: s.cx + u * 35, y: s.cy + u * 12, size: u * 5, at: '#butterfly' });
    s.arrow([s.cx - u * 18, s.cy - u * 6], [s.cx + u * 18, s.cy - u * 6], { head: 'both', label: 'who is dreaming?', at: '#who' });
  },

  descartes(s) {
    const u = U(s);
    s.box('René Descartes, France, 1600s', { x: s.cx, y: s.safe.top + u * 8, size: u * 6, icon: 'feather', color: 'blue', at: 0.3 });
    s.icon('moon', { x: s.cx - u * 30, y: s.cy + u * 8, size: u * 16, color: 'purple', label: 'in a dream', at: '#feel' });
    s.text('"this is real"\n≠ proof', { x: s.cx + u * 30, y: s.cy + u * 8, size: u * 7, font: 'hand', color: 'accent', at: '#proof' });
  },

  doubt(s) {
    const u = U(s);
    s.list([{ text: 'my body?  maybe a dream', icon: 'circle-help', at: '#body' }, { text: 'the sky?  maybe a dream', icon: 'circle-help', at: '#sky' },
      { text: 'someone is dreaming ✓', icon: 'circle-check', at: '#think' }], { x: s.cx - u * 60, y: s.cy - u * 26, size: u * 5.5, card: false });
    s.text('doubt everything', { x: s.cx + u * 42, y: s.cy - u * 20, size: u * 6, color: 'muted', at: 0.3 });
    s.text('"I think,\ntherefore I am."', { x: s.cx + u * 40, y: s.cy + u * 14, size: u * 8, font: 'hand', color: 'accent', at: '#am' });
  },

  tests(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.text('Test: am I awake?', { y: s.safe.top + u * 6, size: u * 7, at: 0.2 });
    s.box('pinch yourself', { id: 't1', x: xs[0], y: s.cy - u * 2, size: u * 6, icon: 'hand', color: 'blue', at: '#pinch' });
    s.text('you can dream a pinch', { x: xs[0], y: s.cy + u * 14, size: u * 4.5, color: 'red', at: 'dream' });
    s.box('writing changes?', { id: 't2', x: xs[1], y: s.cy - u * 2, size: u * 6, icon: 'file-text', color: 'purple', at: '#writing' });
    s.text('no perfect proof', { y: s.safe.bottom - u * 6, size: u * 7, font: 'hand', color: 'accent', at: '#none' });
  },

  summary(s) {
    const u = U(s);
    s.text('How do I *know* that?', { y: s.cy - u * 8, size: u * 11, font: 'hand', at: 0.3 });
    s.text('the start of all science and all philosophy', { y: s.cy + u * 16, size: u * 5.5, color: 'muted', at: '#recap' });
  },
};
