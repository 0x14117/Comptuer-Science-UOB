// Programming Fundamentals (CS1101), Week 1 Day 1: What Is Programming?
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

// A simple sheep: fluffy body, dark head and legs. Drawn around 0, 0.
function sheep(ctx, r) {
  ctx.fillStyle = '#f4f1e8';
  ctx.strokeStyle = '#f4f1e8';
  const puffs = [[-0.5, 0], [0, -0.25], [0.5, 0], [0.25, 0.25], [-0.25, 0.25], [0, 0.05]];
  for (const [x, y] of puffs) { ctx.beginPath(); ctx.arc(x * r, y * r, r * 0.45, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#3a3a3a';
  ctx.beginPath(); ctx.ellipse(r * 0.95, -r * 0.15, r * 0.28, r * 0.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = r * 0.1; ctx.strokeStyle = '#3a3a3a';
  for (const x of [-0.4, -0.1, 0.25, 0.5]) { ctx.beginPath(); ctx.moveTo(x * r, r * 0.4); ctx.lineTo(x * r, r * 0.8); ctx.stroke(); }
}

export default {
  intro(s) {
    const u = U(s);
    s.title('What Is Programming?', { y: s.safe.top + s.safe.h * 0.14, size: u * 10, at: -1 });
    s.text('"A computer is very *fast*\nand very *stupid*."', { id: 'q', y: s.cy - u * 6, size: u * 8, font: 'hand', at: '#quote' });
    s.icon('cpu', { x: s.cx - u * 45, y: s.cy + u * 26, size: u * 14, color: 'blue', label: '1,000,000,000 steps a second', at: '#billion' });
    s.text('*say* ≠ *mean*', { x: s.cx + u * 40, y: s.cy + u * 24, size: u * 6, at: 'exactly' });
  },

  tea(s) {
    const u = U(s);
    s.text('"Put the tea in the cup."', { y: s.safe.top + u * 8, size: u * 7, font: 'hand', at: 0.2 });
    s.box('box of tea', { id: 'tbox', x: s.cx - u * 40, y: s.cy, size: u * 6, icon: 'package', color: 'orange', at: '#box' });
    s.icon('coffee', { id: 'cup', x: s.cx + u * 10, y: s.cy, size: u * 16, color: 'blue', label: 'cup', at: '#cup' });
    s.arrow('tbox', 'cup', { label: 'all of it!', at: '#cup' });
    s.list(['How much tea?', 'Water?', 'Boil it?'], { x: s.cx + u * 40, y: s.cy - u * 18, size: u * 5.5, bullet: 'arrow', at: '#missing', stagger: 0.6 });
    s.text('exact steps + right order', { y: s.safe.bottom - u * 8, size: u * 6.5, color: 'accent', at: 'every' });
  },

  program(s) {
    const u = U(s);
    s.text('*Program*', { y: s.safe.top + u * 8, size: u * 7, at: 0.2 });
    const xs = s.row(3, { width: s.safe.w * 0.78 });
    const parts = [['Input', 'keyboard', '#ipo'], ['Process', 'cpu', '#process'], ['Output', 'monitor', '#output']];
    parts.forEach(([label, icon, at], i) => {
      s.box(label, { id: `p${i}`, x: xs[i], y: s.cy + u * 6, size: u * 7, icon, color: ['green', 'blue', 'purple'][i], at });
      if (i) s.arrow(`p${i - 1}`, `p${i}`, { at });
    });
  },

  baba(s) {
    const u = U(s);
    s.camera([]);
    s.text('*Algorithm*', { y: s.safe.top + u * 5, size: u * 7, at: 0.2 });
    // Gate
    const gx = s.cx;
    s.line([[gx, s.cy - u * 18], [gx, s.cy + u * 26]], { color: 'orange', width: 8, at: 1 });
    s.text('gate', { x: gx, y: s.cy - u * 22, size: u * 4.5, color: 'muted', at: 1 });
    s.icon('paper-bag', { id: 'bag', x: gx - u * 12, y: s.safe.bottom - u * 16, size: u * 10, color: 'orange', label: "Baba's bag", at: '#baba' });
    // Morning: sheep walk out through the gate (left to right). Evening: they walk back.
    for (let i = 0; i < 3; i++) {
      s.draw({ x: gx, y: s.cy + u * 2, at: '#baba', box: { x: 0, y: 0, w: u * 70, h: u * 14 } }, (ctx) => {
        const ev = s.since('#evening');
        let x;
        if (ev > 0) x = u * 30 - Math.min(Math.max(0, ev - i * 1.0) * u * 25, u * 60);
        else x = -u * 30 + Math.min(Math.max(0, s.since('#baba') - i * 1.0) * u * 25, u * 60);
        ctx.translate(x, (i - 1) * u * 7);
        if (ev > 0) ctx.scale(-1, 1);
        sheep(ctx, u * 8);
      });
    }
    s.text('morning: one stone IN per sheep', { x: s.cx - u * 45, y: s.cy - u * 16, size: u * 5.5, at: '#baba', out: '#evening' });
    s.text('evening: one stone OUT per sheep', { x: s.cx + u * 45, y: s.cy - u * 16, size: u * 5.5, at: '#evening' });
    s.number(3, { from: 0, x: gx + u * 22, y: s.safe.bottom - u * 14, size: u * 7, suffix: ' stones', at: '#baba', out: '#evening', dur: 3.4 });
    s.number(0, { from: 3, x: gx + u * 22, y: s.safe.bottom - u * 14, size: u * 7, suffix: ' stones', at: '#evening', dur: 3.4 });
    s.text('Bag empty = all sheep home ✓', { x: s.cx - u * 50, y: s.safe.bottom - u * 14, size: u * 5, color: 'green', at: '#check' });
  },

  rules(s) {
    const u = U(s);
    s.text('A good algorithm is...', { y: s.safe.top + u * 3, size: u * 6, at: 0.1 });
    const xs = s.row(2, { width: s.safe.w * 0.55 });
    const cells = [0, 1, 2, 3].map((i) => ({ x: xs[i % 2], y: s.cy + (i < 2 ? -u * 14 : u * 22), w: s.safe.w * 0.4 }));
    const r = [['Clear', 'one meaning per step', 'eye', 'blue', '#clear'], ['In order', 'boil before you drink', 'list-ordered', 'green', '#order'],
      ['Complete', 'no missing steps', 'check', 'purple', '#complete'], ['Finite', 'it ends', 'flag', 'orange', '#finite']];
    r.forEach(([t, note, icon, color, at], i) => {
      const c = cells[i];
      const b = s.box(t, { x: c.x, y: c.y - u * 3, size: u * 7, icon, color, at, minW: c.w * 0.6 });
      s.text(note, { x: c.x, y: b.bottom + u * 2, valign: 'top', size: u * 4.5, color: 'muted', at });
    });
  },

  languages(s) {
    const u = U(s);
    const cells = s.grid(2, 1, { gap: u * 10 });
    s.text('Machine code', { x: cells[0].x, y: s.cy - u * 24, size: u * 6, at: 0.2 });
    s.code('10110000 01100001\n00000001 11011000', { x: cells[0].x, y: s.cy + u * 2, size: u * 4.5, title: 'the CPU reads', lineNumbers: false, at: 0.4 });
    s.text('Python', { x: cells[1].x, y: s.cy - u * 24, size: u * 6, color: 'accent', at: '#high' });
    s.code('print("Hello")', { x: cells[1].x, y: s.cy + u * 2, size: u * 5, lang: 'py', title: 'people read', lineNumbers: false, at: '#high' });
    s.list([{ text: 'easy to read', icon: 'book-open', at: 'easy' }, { text: 'free', icon: 'gift', at: 'free' }, { text: 'used by Google and NASA', icon: 'rocket', at: 'google' }],
      { x: cells[1].x - u * 22, y: s.cy + u * 16, size: u * 4.5 });
  },

  interpreter(s) {
    const u = U(s);
    s.box('Interpreter', { id: 'int', x: s.cx - u * 45, y: s.cy, size: u * 7, icon: 'scan-line', color: 'blue', at: 0.2 });
    s.code([
      { code: 'print("one")\nprint("two")\nprint("three")', at: '#lines', highlight: [1] },
      { code: 'print("one")\nprint("two")\nprint("three")', at: 'top', highlight: [2] },
      { code: 'print("one")\nprint("two")\nprint("three")', at: 'runs', highlight: [3] },
      { code: 'print("one")\nprint("two)\nprint("three")', at: '#err', highlight: [2] },
    ], { x: s.cx + u * 20, y: s.cy - u * 6, size: u * 5, lang: 'py', title: 'hello.py' });
    s.text('SyntaxError: line 2', { x: s.cx + u * 20, y: s.cy + u * 24, size: u * 5, font: 'mono', color: 'red', at: '#err' });
    s.arrow('int', [s.cx - u * 10, s.cy - u * 6], { at: '#lines' });
    s.note('line by line', { x: s.cx - u * 45, y: s.cy + u * 22, at: '#lines' });
  },

  first(s) {
    const u = U(s);
    s.code('print("Assalam o Alaikum!")\nprint("My name is Zarak.")\nprint("I am from Buner.")', { x: s.cx - u * 42, y: s.cy - u * 4, size: u * 4.2, lang: 'py', title: 'Thonny: hello.py', reveal: 'type', at: 0.3 });
    s.box('F5', { id: 'f5', x: s.cx + u * 48, y: s.cy - u * 30, size: u * 6, icon: 'play', color: 'green', at: '#run' });
    s.terminal([{ out: 'Assalam o Alaikum!', at: '#run' }, { out: 'My name is Zarak.', at: 'appear' }, { out: 'I am from Buner.', at: 'shell' }],
      { x: s.cx + u * 48, y: s.cy + u * 4, w: u * 56, size: u * 4, title: 'Shell', at: '#run' });
    s.text('1 → 2 → 3 = *sequence*', { y: s.safe.bottom - u * 6, size: u * 6, at: '#seq' });
  },

  summary(s) {
    const u = U(s);
    s.title('Plan the steps, then write the code', { y: s.safe.top + u * 12, size: u * 7, at: 0.1 });
    const xs = s.row(3, { width: s.safe.w * 0.8 });
    [['Algorithm', 'list-checks', 'plan#1', 'orange'], ['Python program', 'file-code', 'python', 'blue'], ['Computer follows exactly', 'cpu', 'follow', 'green']].forEach(([l, icon, at, color], i) => {
      s.box(l, { id: `z${i}`, x: xs[i], y: s.cy + u * 6, size: u * 5.5, icon, color, at, maxWidth: u * 50 });
      if (i) s.arrow(`z${i - 1}`, `z${i}`, { at });
    });
  },
};
