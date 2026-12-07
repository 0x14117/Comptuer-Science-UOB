// ICT (CS1316) Week 1 Day 1: What Is a Computer?
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

function stone(ctx, r) {
  ctx.fillStyle = '#b9b2a3'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.75, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.25, r * 0.35, r * 0.2, 0.3, 0, Math.PI * 2); ctx.fill();
}

export default {
  intro(s) {
    const u = U(s);
    s.title('What Is a Computer?', { y: s.safe.top + s.safe.h * 0.12, size: u * 10, at: -1 });
    s.icon('paper-bag', { id: 'bag', x: s.cx, y: s.cy + u * 8, size: u * 22, color: 'orange', label: "Baba's bag", at: 1.5 });
    s.text('morning: sheep out → stone IN', { x: s.cx - u * 52, y: s.cy - u * 8, size: u * 5, at: '#bag' });
    s.text('evening: sheep back → stone OUT', { x: s.cx + u * 52, y: s.cy - u * 8, size: u * 5, at: '#evening' });
    s.draw({ x: s.cx + u * 30, y: s.cy + u * 22, at: '#lost', enter: 'pop', box: { x: 0, y: 0, w: u * 8, h: u * 6 } }, (ctx) => stone(ctx, u * 3.5));
    s.text('1 stone left = 1 sheep lost!', { x: s.cx + u * 52, y: s.cy + u * 30, size: u * 5, color: 'red', at: '#lost' });
  },

  computer(s) {
    const u = U(s);
    s.icon('monitor', { x: s.cx, y: s.cy - u * 14, size: u * 22, color: 'blue', label: 'computer', at: 0.3 });
    s.list([{ text: 'takes in *data*', icon: 'log-in', at: 'takes' }, { text: 'works on it with *instructions*', icon: 'cog', at: 'works' },
      { text: 'gives a *result*', icon: 'log-out', at: 'gives' }, { text: 'can *save* it', icon: 'save', at: '#store' }],
      { x: s.cx - u * 40, y: s.cy + u * 6, size: u * 5, card: false });
  },

  cook(s) {
    const u = U(s);
    const xs = s.row(4, { width: s.safe.w * 0.86 });
    const top = [['rice, meat, salt', 'wheat', 0.3], ['recipe', 'book-open', '#recipe'], ['cooks', 'cooking-pot', '#cooks'], ['biryani', 'utensils', '#biryani']];
    const bot = ['data', 'program', 'process', 'result'];
    top.forEach(([l, icon, at], i) => {
      s.box(l, { id: `c${i}`, x: xs[i], y: s.cy - u * 14, size: u * 5, icon, color: 'orange', at });
      if (i) s.arrow(`c${i - 1}`, `c${i}`, { at });
      s.box(bot[i], { id: `k${i}`, x: xs[i], y: s.cy + u * 22, size: u * 5.5, color: 'blue', at: 'computer' });
      if (i) s.arrow(`k${i - 1}`, `k${i}`, { at: 'computer' });
    });
    s.text('cook', { x: s.safe.left + u * 2, y: s.cy - u * 30, align: 'left', size: u * 4.5, color: 'muted', at: '#in' });
    s.text('computer', { x: s.safe.left + u * 2, y: s.cy + u * 6, align: 'left', size: u * 4.5, color: 'muted', at: 'computer' });
  },

  ipo(s) {
    const u = U(s);
    s.text('3 steps for every job', { y: s.safe.top + u * 4, size: u * 6, at: 0.2 });
    const xs = s.row(3, { width: s.safe.w * 0.8 });
    [['INPUT', 'keyboard', 'green', '#input'], ['PROCESS', 'cpu', 'blue', '#process'], ['OUTPUT', 'monitor', 'purple', '#output']].forEach(([l, icon, color, at], i) => {
      s.box(l, { id: `i${i}`, x: xs[i], y: s.cy - u * 10, size: u * 7, icon, color, at });
      if (i) s.arrow(`i${i - 1}`, `i${i}`, { at });
    });
    s.box('STORAGE', { id: 'st', x: s.cx, y: s.cy + u * 26, size: u * 6, icon: 'hard-drive', color: 'orange', at: '#storage' });
    s.arrow('i1', 'st', { at: '#storage', head: 'both' });
  },

  atm(s) {
    const u = U(s);
    const xs = s.row(3, { width: s.safe.w * 0.86 });
    s.icon('credit-card', { x: xs[0], y: s.cy - u * 8, size: u * 16, color: 'green', label: 'Input', at: 0.3 });
    s.text('card, PIN, amount', { x: xs[0], y: s.cy + u * 20, size: u * 4.5, color: 'muted', at: 0.3 });
    s.icon('landmark', { x: xs[1], y: s.cy - u * 8, size: u * 16, color: 'blue', label: 'Process', at: '#check' });
    s.text('checks PIN + balance', { x: xs[1], y: s.cy + u * 20, size: u * 4.5, color: 'muted', at: '#check' });
    s.icon('banknote', { x: xs[2], y: s.cy - u * 8, size: u * 16, color: 'purple', label: 'Output', at: '#cash' });
    s.text('cash + slip', { x: xs[2], y: s.cy + u * 20, size: u * 4.5, color: 'muted', at: '#cash' });
  },

  garbage(s) {
    const u = U(s);
    s.box('wrong data', { id: 'g1', x: s.cx - u * 50, y: s.cy, size: u * 6, icon: 'trash-2', color: 'red', at: 'Baba' });
    s.box('computer', { id: 'g2', x: s.cx, y: s.cy, size: u * 6, icon: 'cpu', color: 'blue', at: '#wrong' });
    s.box('wrong answer', { id: 'g3', x: s.cx + u * 50, y: s.cy, size: u * 6, icon: 'circle-x', color: 'red', at: '#wrong' });
    s.arrow('g1', 'g2', { at: '#wrong' }); s.arrow('g2', 'g3', { at: '#wrong' });
    s.list(['fast', 'exact', 'not clever by itself'], { x: s.cx - u * 20, y: s.safe.top + u * 4, size: u * 5, bullet: 'check', card: false, at: 0.3, stagger: 0.8 });
    s.text('Garbage in, garbage out', { y: s.safe.bottom - u * 10, size: u * 8, font: 'hand', color: 'accent', at: 'garbage#1' });
  },

  data(s) {
    const u = U(s);
    s.text('Data', { x: s.cx - u * 45, y: s.safe.top + u * 8, size: u * 7, at: 0.2 });
    s.text('45, 78, 62, 90, 55', { id: 'marks', x: s.cx - u * 50, y: s.cy, size: u * 5.5, font: 'mono', at: '#marks' });
    s.arrow([s.cx - u * 12, s.cy], [s.cx + u * 14, s.cy], { label: 'process', at: '#info' });
    s.text('Information', { x: s.cx + u * 45, y: s.safe.top + u * 8, size: u * 7, color: 'accent', at: '#info' });
    s.text('average: *66*\ntop score: *90*', { x: s.cx + u * 45, y: s.cy, size: u * 7, at: '#avg' });
  },

  where(s) {
    const u = U(s);
    const xs = s.row(5, { width: s.safe.w * 0.9 });
    [['Banks', 'landmark', 0.3], ['Hospitals', 'hospital', '#hosp'], ['Universities', 'graduation-cap', '#uni'], ['Shops', 'store', '#shops'], ['NADRA', 'id-card', '#gov']]
      .forEach(([l, icon, at], i) => s.icon(icon, { x: xs[i], y: s.cy, size: u * 16, color: ['green', 'red', 'blue', 'orange', 'purple'][i], label: l, at }));
  },

  summary(s) {
    const u = U(s);
    s.title('Input → Process → Output + Storage', { y: s.cy - u * 12, size: u * 8, at: 0.2 });
    s.text('Data → *Information*', { y: s.cy + u * 14, size: u * 8, font: 'hand', at: 'data#2' });
  },
};
