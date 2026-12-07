// Programming Fundamentals (CS1101) Week 1 Day 3: Lab 1, Baba's first counting program
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title("Baba's First Counting Program", { y: s.safe.top + s.safe.h * 0.08, size: u * 8, at: -1 });
    s.text('"Show me. Not tell me. Show me."', { y: s.cy - u * 14, size: u * 7, font: 'hand', color: 'accent', at: '#show' });
    s.icon('file-text', { x: s.cx - u * 30, y: s.cy + u * 16, size: u * 16, color: 'blue', label: 'a flock report', at: '#plan' });
    s.icon('list-checks', { x: s.cx + u * 30, y: s.cy + u * 16, size: u * 16, color: 'orange', label: 'every step, exactly', at: '#exact' });
  },

  plan(s) {
    const u = U(s);
    s.camera([]);
    s.text('Plan first, type later', { y: s.safe.top + u * 4, size: u * 7, bold: true, at: 0.2 });
    s.list([
      { text: 'title', icon: 'heading', at: 'title' },
      { text: 'animals + total', icon: 'paw-print', at: 'animals' },
      { text: 'out, home, missing', icon: 'sunrise', at: 'evening' },
      { text: 'goat milk', icon: 'milk', at: 'milk' },
      { text: 'a picture', icon: 'image', at: 'picture' },
    ], { x: s.cx - u * 70, y: s.cy - u * 26, size: u * 5.5, card: false });
    s.code('28 + 12 + 5 = 45\n45 - 44     = 1\n12 × 1.5    = 18\n45 ÷ 3      = 15', { x: s.cx + u * 34, y: s.cy - u * 4, size: u * 4.5, title: 'notebook (by hand)', at: '#hand' });
    s.text('program = hand? ✓', { x: s.cx + u * 34, y: s.cy + u * 26, size: u * 6, font: 'hand', color: 'green', at: '#why' });
  },

  title(s) {
    const u = U(s);
    s.box('File › Save As › flock-report.py', { y: s.safe.top + u * 4, size: u * 5, font: 'mono', color: 'blue', at: 0.2 });
    s.code('# flock-report.py\n# Written by Zarak, Week 1\n# ----- Title -----\nprint("=" * 30)\nprint("     BABA\'S FLOCK REPORT")\nprint("=" * 30)',
      { x: s.cx - u * 30, y: s.cy - u * 6, size: u * 4.2, lang: 'py', title: 'flock-report.py', at: '#code' });
    s.terminal([{ out: '======================', at: '#run' }, { out: "   BABA'S FLOCK REPORT", at: '#run' }, { out: '======================', at: '#run' }],
      { x: s.cx + u * 54, y: s.cy - u * 6, w: u * 60, size: u * 3.2, title: 'Shell', at: '#run' });
    s.box('Ctrl + S  →  F5', { x: s.cx - u * 30, y: s.cy + u * 26, size: u * 5, font: 'mono', color: 'accent', at: '#run' });
    s.text('test ✓ → next part', { x: s.cx + u * 52, y: s.cy + u * 26, size: u * 6, font: 'hand', color: 'green', at: '#test' });
  },

  animals(s) {
    const u = U(s);
    s.code('print("Sheep:", 28)\nprint("Goats:", 12)\nprint("Lambs:", 5)\nprint("Total animals:", 28 + 12 + 5)\nprint()\nprint("Missing:", 45 - 44)',
      { x: s.cx - u * 30, y: s.cy - u * 6, size: u * 4.2, lang: 'py', title: 'flock-report.py', at: 0.3, highlight: [4] });
    s.terminal([{ out: 'Sheep: 28', at: '#sheep' }, { out: 'Goats: 12', at: '#sheep' }, { out: 'Lambs: 5', at: '#sheep' }, { out: 'Total animals: 45', at: '#total' }, { out: '', at: '#total' }, { out: 'Missing: 1', at: '#missing' }],
      { x: s.cx + u * 50, y: s.cy - u * 6, w: u * 48, size: u * 4, title: 'Shell', at: '#sheep' });
    s.text('out − home = missing', { y: s.cy + u * 30, size: u * 6.5, font: 'hand', color: 'accent', at: '#missing' });
  },

  milk(s) {
    const u = U(s);
    s.camera([]);
    const rows = [['12 × 1.5', '18.0', '#day'], ['12 × 1.5 × 7', '126.0', '#point'], ['45 / 3', '15.0', '#share']];
    rows.forEach(([a, b, at], i) => {
      s.text(a, { x: s.cx - u * 30, y: s.cy - u * 18 + i * u * 16, size: u * 8, font: 'mono', at });
      s.text('→  ' + b, { x: s.cx + u * 32, y: s.cy - u * 18 + i * u * 16, size: u * 8, font: 'mono', color: 'green', at });
    });
    s.text('a decimal in → a decimal out;  / always gives a decimal', { y: s.cy + u * 34, size: u * 5, color: 'accent', at: '#share' });
  },

  bag(s) {
    const u = U(s);
    s.code('print("   ______")\nprint("  /      \\\\")\nprint(" | o o o  |")\nprint(" | o o o  |")\nprint("  \\\\______/")',
      { x: s.cx - u * 30, y: s.cy - u * 4, size: u * 4.4, lang: 'py', title: 'the bag', at: 0.3, highlight: [2, 5] });
    s.terminal([{ out: '   ______', at: '#ascii' }, { out: '  /      \\', at: '#ascii' }, { out: ' | o o o  |', at: '#ascii' }, { out: ' | o o o  |', at: '#ascii' }, { out: '  \\______/', at: '#ascii' }],
      { x: s.cx + u * 48, y: s.cy - u * 4, w: u * 44, size: u * 4.4, title: 'ASCII art', at: '#ascii' });
    s.text('\\\\  prints one  \\', { y: s.cy + u * 30, size: u * 6.5, font: 'mono', color: 'accent', at: '#slash' });
  },

  check(s) {
    const u = U(s);
    s.camera([]);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.icon('list-checks', { x: xs[0], y: s.cy, size: u * 20, color: 'green', label: 'by hand = program?', at: '#table' });
    s.icon('usb', { x: xs[1], y: s.cy, size: u * 20, color: 'blue', label: 'back up to a USB stick', at: '#backup' });
  },

  summary(s) {
    const u = U(s);
    s.list([
      { text: 'plan on paper first', icon: 'notebook-pen', at: 0.3 },
      { text: 'build in parts, Ctrl + S, F5', icon: 'blocks', at: 'build' },
      { text: '/ and decimals give .0', icon: 'divide', at: 'test' },
      { text: 'check the answers yourself', icon: 'circle-check', at: '#recap' },
    ], { x: s.cx - u * 50, y: s.cy - u * 18, size: u * 6, card: false });
  },
};
