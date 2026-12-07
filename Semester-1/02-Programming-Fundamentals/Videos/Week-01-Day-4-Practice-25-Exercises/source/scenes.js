// Programming Fundamentals (CS1101) Week 1 Day 4: Practice, 25 exercises
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('Python Practice: 25 Exercises', { y: s.safe.top + s.safe.h * 0.08, size: u * 8, at: -1 });
    s.text('hints: yes  ·  answers: only after you try', { y: s.cy - u * 18, size: u * 6, color: 'muted', at: '#rule' });
    s.code('print(78 + 85 + 92 / 3)', { x: s.cx, y: s.cy + u * 2, size: u * 5.5, lang: 'py', title: 'ex14.py', at: 0.4 });
    s.text('193.66666666666666 ?!', { y: s.cy + u * 22, size: u * 8, font: 'mono', color: 'red', at: '#bug' });
    s.text('nobody gets 193 out of 100', { y: s.cy + u * 34, size: u * 5.5, font: 'hand', color: 'accent', at: '#wrong' });
  },

  fix(s) {
    const u = U(s);
    s.camera([]);
    s.box('× and ÷ before + and −', { y: s.safe.top + u * 6, size: u * 6, color: 'blue', at: '#hint' });
    s.text('78 + 85 + 92 / 3', { y: s.cy - u * 12, size: u * 9, font: 'mono', color: 'red', at: 0.3 });
    s.text('only 92 was divided', { x: s.cx + u * 52, y: s.cy - u * 2, size: u * 5, color: 'red', at: '#only' });
    s.text('(78 + 85 + 92) / 3', { y: s.cy + u * 12, size: u * 9, font: 'mono', color: 'green', at: '#brackets' });
    s.text('= 85.0 ✓', { y: s.cy + u * 28, size: u * 9, font: 'mono', color: 'green', at: '#right' });
  },

  how(s) {
    const u = U(s);
    s.camera([]);
    s.list([
      { text: 'ex01.py, ex02.py … one file each', icon: 'file-code', at: 0.3 },
      { text: 'try first: at least 5 minutes', icon: 'timer', at: '#try' },
      { text: 'stuck? read only that hint', icon: 'lightbulb', at: '#hints' },
      { text: 'still stuck? skip, come back', icon: 'skip-forward', at: '#skip' },
      { text: 'answers only at the end', icon: 'lock', at: '#answers' },
    ], { x: s.cx - u * 60, y: s.cy - u * 26, size: u * 6.5, card: false });
  },

  predict(s) {
    const u = U(s);
    s.camera([]);
    const rows = [['print(7 + 8)', '15', '#p1'], ['print("7 + 8")', '7 + 8', '#p2'], ['print("7" + "8")', '78', '#p3']];
    rows.forEach(([c, o, at], i) => {
      const y = s.cy - u * 20 + i * u * 18;
      s.text(c, { x: s.cx - u * 70, y, align: 'left', size: u * 7.5, font: 'mono', at });
      s.text('→  ' + o, { x: s.cx + u * 30, y, align: 'left', size: u * 7.5, font: 'mono', color: 'green', at });
    });
    s.text('predict first, then run', { y: s.safe.top + u * 4, size: u * 6, color: 'accent', at: 0.2 });
  },

  find(s) {
    const u = U(s);
    s.camera([]);
    s.text('print("Good morning)', { x: s.cx - u * 70, y: s.cy - u * 18, align: 'left', size: u * 7, font: 'mono', at: 0.3 });
    s.box('SyntaxError: missing "', { x: s.cx + u * 50, y: s.cy - u * 18, size: u * 5, color: 'red', at: '#f1' });
    s.text('PRINT("hello")', { x: s.cx - u * 70, y: s.cy + u * 2, align: 'left', size: u * 7, font: 'mono', at: '#f2' });
    s.box('NameError: use print', { x: s.cx + u * 50, y: s.cy + u * 2, size: u * 5, color: 'red', at: '#f2' });
    s.text('error type · what is wrong · fixed line', { y: s.cy + u * 26, size: u * 6, font: 'hand', color: 'accent', at: '#write' });
  },

  summary(s) {
    const u = U(s);
    s.camera([]);
    s.text('the struggle', { y: s.cy - u * 10, size: u * 12, font: 'hand', at: 0.2 });
    s.text('is the learning', { y: s.cy + u * 10, size: u * 12, font: 'hand', color: 'accent', at: '#recap' });
  },
};
