// ICT (CS1316) Week 1 Day 4: Practice day
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

const qa = (s, u, items) => {
  items.forEach(([q, a, qat, aat], i) => {
    const y = s.cy - u * 22 + i * u * 30;
    s.text('Q: ' + q, { x: s.cx - u * 80, y, align: 'left', size: u * 7, maxWidth: u * 165, at: qat });
    s.text('A: ' + a, { x: s.cx - u * 80, y: y + u * 12, align: 'left', size: u * 6.5, maxWidth: u * 165, color: 'green', at: aat });
  });
};

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('ICT Practice Day', { y: s.safe.top + s.safe.h * 0.08, size: u * 9, at: -1 });
    s.text('ا', { x: s.cx - u * 36, y: s.cy + u * 2, size: u * 34, font: 'hand', color: 'accent', at: '#alif' });
    s.text('× 10,000', { x: s.cx - u * 4, y: s.cy + u * 6, size: u * 9, font: 'mono', at: '#alif' });
    s.text('easy ≠ mastered', { y: s.cy + u * 32, size: u * 8, font: 'hand', color: 'red', at: '#why' });
    s.icon('pen-tool', { x: s.cx + u * 50, y: s.cy + u * 2, size: u * 16, color: 'blue', label: 'a calligrapher in Peshawar', at: 0.4 });
  },

  today(s) {
    const u = U(s);
    s.camera([]);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.icon('eye', { x: xs[0], y: s.cy - u * 14, size: u * 16, color: 'muted', label: 'reading = watching someone swim', at: 0.3 });
    s.icon('waves', { x: xs[1], y: s.cy - u * 14, size: u * 16, color: 'blue', label: 'practice = getting in the water', at: 'Practice' });
    s.text('A S D F   J K L ;', { y: s.cy + u * 16, size: u * 8, font: 'mono', color: 'accent', at: '#typing' });
    s.text('Level 1 easy → 2 understand → 3 apply → 4 think', { y: s.cy + u * 32, size: u * 5.5, at: '#levels' });
  },

  q1(s) {
    const u = U(s);
    s.camera([]);
    s.box('pause and answer first', { y: s.safe.top + u * 4, size: u * 5, color: 'orange', at: 0.2 });
    qa(s, u, [['Is a mouse input or output?', 'Input: you give commands with it.', '#q1', '#a1'],
      ['Which memory is lost when the power goes off?', 'RAM. The hard disk keeps your files.', '#q2', '#a2']]);
  },

  q2(s) {
    const u = U(s);
    s.camera([]);
    s.box('pause and answer first', { y: s.safe.top + u * 4, size: u * 5, color: 'orange', at: 0.2 });
    qa(s, u, [['Two hours of typing, lost in a power cut. Why?', 'It was only in RAM. No save, so nothing went to the disk.', '#q3', '#a3'],
      ['Why is a touch screen input AND output?', 'You touch it (input), and it shows pictures (output).', '#q4', '#a4']]);
  },

  apply(s) {
    const u = U(s);
    s.camera([]);
    s.list([
      { text: 'ICT › Week-01: drag your files in', icon: 'folder-input', at: '#folder' },
      { text: 'F2 renames', icon: 'pencil', at: '#rename' },
      { text: 'delete, then restore from the Recycle Bin', icon: 'trash-2', at: '#bin' },
      { text: 'Alt + Tab between 3 programs', icon: 'app-window', at: '#alttab' },
    ], { x: s.cx - u * 60, y: s.cy - u * 22, size: u * 6.5, card: false });
  },

  think(s) {
    const u = U(s);
    s.camera([]);
    const xs = s.row(3, { width: s.safe.w * 0.7 });
    [['timer / sensor', 'INPUT', 'green'], ['decide the colour', 'PROCESS', 'blue'], ['red, yellow, green', 'OUTPUT', 'purple']].forEach(([t, h, c], i) => {
      s.box(h, { x: xs[i], y: s.cy - u * 22, size: u * 6, color: c, at: '#traffic' });
      s.text(t, { x: xs[i], y: s.cy - u * 8, size: u * 5, at: '#traffic' });
    });
    s.text('brain vs computer: 2 the same, 2 different', { y: s.cy + u * 24, size: u * 6, font: 'hand', color: 'accent', at: '#brain' });
  },

  tips(s) {
    const u = U(s);
    s.camera([]);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.icon('pen-line', { x: xs[0], y: s.cy - u * 4, size: u * 20, color: 'red', label: 'mark mistakes in colour', at: '#red' });
    s.icon('timer', { x: xs[1], y: s.cy - u * 4, size: u * 20, color: 'green', label: 'the 2-minute rule', at: '#two' });
  },

  summary(s) {
    const u = U(s);
    s.camera([]);
    s.text('easy ≠ mastered', { y: s.cy - u * 10, size: u * 12, font: 'hand', color: 'accent', at: 0.2 });
    s.text('practise the easy things', { y: s.cy + u * 12, size: u * 7, at: '#recap' });
  },
};
