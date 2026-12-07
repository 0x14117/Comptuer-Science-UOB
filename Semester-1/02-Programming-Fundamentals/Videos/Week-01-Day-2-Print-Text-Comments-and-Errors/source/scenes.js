// Programming Fundamentals (CS1101) Week 1 Day 2: Print, Text, Comments and Errors
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.title('Print, Text, Comments and Errors', { y: s.safe.top + s.safe.h * 0.08, size: u * 8, at: -1 });
    s.code('print("Assalam o Alaikum")\nprint("I am Imran")\nPrint("I like cricket")', { x: s.cx - u * 32, y: s.cy + u * 2, size: u * 4, lang: 'py', title: 'imran.py', highlight: [3], at: 0.3 });
    s.text("NameError: name 'Print'\nis not defined", { x: s.cx + u * 45, y: s.cy - u * 2, size: u * 4.5, font: 'mono', color: 'red', at: 'red' });
    s.text('= a letter, not a disaster', { x: s.cx + u * 45, y: s.cy + u * 18, size: u * 5.5, font: 'hand', color: 'accent', at: '#letter' });
  },

  numbers(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.62 });
    s.code('print(2 + 3)', { x: xs[0], y: s.cy - u * 14, size: u * 5.5, lang: 'py', title: false, lineNumbers: false, at: 0.3 });
    s.terminal([{ out: '5', at: '#calc' }], { x: xs[0], y: s.cy + u * 14, w: u * 50, size: u * 6, title: 'Shell', at: '#calc' });
    s.code('print("2 + 3")', { x: xs[1], y: s.cy - u * 14, size: u * 5.5, lang: 'py', title: false, lineNumbers: false, at: '#text' });
    s.terminal([{ out: '2 + 3', at: '#text' }], { x: xs[1], y: s.cy + u * 14, w: u * 50, size: u * 6, title: 'Shell', at: '#text' });
    s.text('answers', { x: xs[0], y: s.safe.bottom - u * 2, size: u * 5, color: 'green', at: '#calc' });
    s.text('reads aloud', { x: xs[1], y: s.safe.bottom - u * 2, size: u * 5, color: 'orange', at: '#text' });
  },

  comma(s) {
    const u = U(s);
    s.code([
      { code: 'print("Sheep:", 45)', at: 0.3 },
      { code: 'print("Sheep:", 45)\nprint("5" + "3")', at: '#join', highlight: [2] },
      { code: 'print("Sheep:", 45)\nprint("5" + "3")\nprint("-" * 20)', at: '#times', highlight: [3] },
    ], { x: s.cx - u * 32, y: s.cy - u * 6, size: u * 4.5, lang: 'py', title: 'day2-print.py' });
    s.terminal([{ out: 'Sheep: 45', at: '#comma' }, { out: '53', at: '#join' }, { out: '--------------------', at: '#times' }], { x: s.cx + u * 40, y: s.cy - u * 6, w: u * 66, size: u * 3.8, title: 'Shell', at: '#comma' });
    s.text('"5" + "3" joins → 53, not 8', { y: s.safe.bottom - u * 6, size: u * 5, color: 'accent', at: '#join' });
  },

  quotes(s) {
    const u = U(s);
    s.code([
      { code: 'print("Buner")\nprint(\'Buner\')', at: 0.3 },
      { code: 'print(\'Baba said "Come home!"\')', at: '#inside' },
      { code: 'print(\'Baba said "Come home!"\')\nprint("Line one\\nLine two")', at: '#n', highlight: [2] },
      { code: 'print(\'Baba said "Come home!"\')\nprint("Line one\\nLine two")\nprint("Name:\\tZarak")', at: '#t', highlight: [3] },
    ], { x: s.cx - u * 26, y: s.cy - u * 6, size: u * 4.2, lang: 'py', title: 'strings.py' });
    s.terminal([{ out: 'Baba said "Come home!"', at: '#inside' }, { out: 'Line one', at: '#n' }, { out: 'Line two', at: '#n' }, { out: 'Name:    Zarak', at: '#t' }],
      { x: s.cx + u * 52, y: s.cy - u * 6, w: u * 54, size: u * 3.6, title: 'Shell', at: '#inside' });
  },

  comments(s) {
    const u = U(s);
    s.code('# Baba\'s flock: prints the sheep count\n# Written by Zarak, Week 1\nprint("Sheep:", 45)   # the count', { x: s.cx, y: s.cy - u * 8, size: u * 5, lang: 'py', title: 'flock.py', highlight: [1, 2], at: 0.3 });
    s.text('# = a note for people. Python skips it.', { y: s.cy + u * 20, size: u * 5.5, color: 'muted', at: '#ignore' });
    s.text('what it does + who wrote it', { y: s.safe.bottom - u * 4, size: u * 6, font: 'hand', color: 'accent', at: '#habit' });
  },

  errors(s) {
    const u = U(s);
    s.camera([]);
    const lines = ['Traceback (most recent call last):', '  File "day2.py", line 3, in <module>', '    Print("I like cricket")', "NameError: name 'Print' is not defined"];
    lines.forEach((l, i) => s.text(l, { id: `e${i}`, x: s.safe.left + u * 6, y: s.cy - u * 20 + i * u * 9, align: 'left', size: u * 4.8, font: 'mono', color: i === 3 ? 'red' : 'ink', at: 0.2, sfx: i === 0 }));
    s.annotate('e3', { type: 'box', color: 'orange', at: '#last' });
    s.text('① read this first', { x: s.cx + u * 38, y: s.cy + u * 18, size: u * 5, color: 'orange', at: '#last' });
    s.annotate('e1', { type: 'underline', color: 'blue', at: '#line' });
    s.text('② where', { x: s.cx + u * 45, y: s.cy - u * 11, size: u * 5, color: 'blue', at: '#line' });
    s.arrow([s.cx + u * 65, s.cy + u * 30], [s.cx + u * 65, s.cy - u * 26], { label: 'bottom up', labelSide: 'left', at: 0.6 });
  },

  four(s) {
    const u = U(s);
    s.camera([]);
    const cells = s.grid(2, 2, { gap: u * 4 });
    const e = [['SyntaxError', 'print("hi)', 'grammar wrong', '#syntax'], ['NameError', 'Print("hi")', 'unknown word', '#name'],
      ['TypeError', 'print("Age: " + 18)', 'text + number', '#type'], ['IndentationError', '   print("hi")', 'spaces at the start', '#indent']];
    e.forEach(([t, code, note, at], i) => {
      const c = cells[i];
      s.text(t, { x: c.x, y: c.y - u * 16, size: u * 10, color: 'red', bold: true, at: i ? at : 0.3 });
      s.text(code, { x: c.x, y: c.y, size: u * 8, font: 'mono', at: i ? at : 0.3 });
      s.text(note, { x: c.x, y: c.y + u * 15, size: u * 8, color: 'muted', at: i ? at : 0.3 });
    });
  },

  summary(s) {
    const u = U(s);
    s.list([{ text: 'quotes make *text*', icon: 'quote', at: 0.2 }, { text: 'commas: many things on one line', icon: 'list', at: 'commas' },
      { text: '# starts a comment', icon: 'hash', at: 'hash' }, { text: 'errors are letters: read the last line first', icon: 'mail', at: 'Every' }],
      { x: s.cx - u * 55, y: s.cy - u * 24, size: u * 6, card: false });
  },
};
