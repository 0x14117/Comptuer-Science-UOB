// ICT (CS1316) Week 1 Day 3: Lab 1, Windows, Notepad and your first folder
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('Windows and Your First Folder', { y: s.safe.top + s.safe.h * 0.08, size: u * 8, at: -1 });
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.icon('cooking-pot', { x: xs[0], y: s.cy, size: u * 26, color: 'green', label: "Bibi's kitchen: everything has a place", at: 0.3 });
    s.icon('package-open', { x: xs[1], y: s.cy, size: u * 26, color: 'red', label: 'one big heap: an hour to find a charger', at: '#heap' });
  },

  windows(s) {
    const u = U(s);
    s.box('Operating system (OS)', { y: s.safe.top + u * 8, size: u * 7, color: 'blue', at: 0.3 });
    s.text('the main software that runs the computer', { y: s.cy - u * 14, size: u * 5.5, color: 'muted', at: '#os' });
    const xs = s.row(3, { width: s.safe.w * 0.7 });
    s.icon('app-window', { x: xs[0], y: s.cy + u * 14, size: u * 16, color: 'blue', label: 'Windows', at: '#os' });
    s.icon('smartphone', { x: xs[1], y: s.cy + u * 14, size: u * 16, color: 'green', label: 'Android', at: '#phone' });
    s.icon('tablet-smartphone', { x: xs[2], y: s.cy + u * 14, size: u * 16, color: 'purple', label: 'iOS', at: '#phone' });
  },

  desktop(s) {
    const u = U(s);
    s.camera([]);
    const W = u * 140, H = u * 72, x0 = s.cx - W / 2, y0 = s.cy - H / 2 - u * 4;
    s.box('', { x: s.cx, y: y0 + H / 2, w: W, h: H, color: 'muted', at: 0.2 });
    s.text('desktop = your working table', { x: s.cx, y: y0 + u * 30, size: u * 5.5, font: 'hand', color: 'accent', at: 0.6 });
    ['folder', 'file-text', 'calculator'].forEach((n, i) => s.icon(n, { x: x0 + u * 12, y: y0 + u * 10 + i * u * 14, size: u * 8, color: 'yellow', at: '#icons' }));
    s.text('icons', { x: x0 + u * 30, y: y0 + u * 24, size: u * 5, color: 'yellow', at: '#icons' });
    s.box('', { id: 'bar', x: s.cx, y: y0 + H - u * 5, w: W - u * 2, h: u * 8, color: 'blue', at: '#taskbar' });
    s.text('taskbar', { x: s.cx, y: y0 + H - u * 5, size: u * 4.5, color: 'blue', at: '#taskbar' });
    s.icon('layout-grid', { x: x0 + u * 8, y: y0 + H - u * 5, size: u * 6, color: 'accent', label: 'Start', at: '#start' });
    s.text('clock · sound · Wi-Fi', { x: x0 + W - u * 22, y: y0 + H - u * 5, size: u * 4, color: 'green', at: '#tray' });
  },

  window(s) {
    const u = U(s);
    s.camera([]);
    const W = u * 100, H = u * 56, x0 = s.cx - W / 2 - u * 20, y0 = s.cy - H / 2;
    s.box('', { x: x0 + W / 2, y: y0 + H / 2, w: W, h: H, color: 'ink', at: 0.2 });
    s.text('Notepad  (title bar)', { x: x0 + u * 26, y: y0 + u * 5, size: u * 4.5, at: 0.3 });
    const btn = [['–', 'minimise: hide on the taskbar', '#min', 'yellow'], ['☐', 'maximise: fill the screen', '#max', 'green'], ['X', 'close', '#close', 'red']];
    btn.forEach(([g, t, at, c], i) => {
      s.box(g, { x: x0 + W - u * 26 + i * u * 10, y: y0 + u * 5, size: u * 5, color: c, at, font: 'mono' });
      s.text(t, { x: x0 + W + u * 8, y: y0 + u * 18 + i * u * 10, align: 'left', size: u * 4.5, color: c, at });
    });
    s.text('drag the title bar to move', { x: x0 + W / 2, y: y0 + u * 26, size: u * 5, font: 'hand', color: 'accent', at: '#move' });
    s.text('drag a corner ↘ to resize', { x: x0 + W / 2, y: y0 + u * 40, size: u * 5, font: 'hand', color: 'accent', at: '#size' });
  },

  folders(s) {
    const u = U(s);
    s.camera([]);
    s.box('Windows key + E  →  File Explorer', { y: s.safe.top + u * 6, size: u * 5.5, color: 'blue', font: 'mono', at: '#explorer' });
    const L = s.cx - u * 50, y0 = s.cy - u * 26;
    s.list([{ text: 'Documents', icon: 'folder' }], { x: L, y: y0, size: u * 5.5, card: false, at: 0.3 });
    s.list([{ text: 'BSCS', icon: 'folder' }], { x: L + u * 10, y: y0 + u * 11, size: u * 5.5, card: false, at: '#bscs' });
    s.list([{ text: 'Semester-1', icon: 'folder' }], { x: L + u * 20, y: y0 + u * 22, size: u * 5.5, card: false, at: '#sem' });
    s.list(['ICT', 'Programming', 'Calculus', 'Statistics', 'English'].map((t) => ({ text: t, icon: 'folder' })),
      { x: L + u * 30, y: y0 + u * 33, size: u * 4.5, card: false, at: '#subjects', stagger: 0.25 });
    s.text('Semester-1, not "Semester 1"', { x: s.cx + u * 45, y: s.cy + u * 10, size: u * 5.5, font: 'hand', color: 'accent', at: '#tip' });
  },

  save(s) {
    const u = U(s);
    s.code('My name: Zarak\nDate: Monday\nWhy I am studying Computer Science:\nto build apps for my village', { x: s.cx, y: s.cy - u * 18, size: u * 4.5, title: 'Untitled - Notepad', at: 0.3 });
    s.box('Ctrl + S', { x: s.cx - u * 52, y: s.cy + u * 10, size: u * 6, color: 'accent', font: 'mono', at: '#ctrls' });
    s.text('Documents › BSCS › Semester-1 › ICT', { x: s.cx + u * 24, y: s.cy + u * 10, size: u * 5, font: 'mono', color: 'blue', at: '#path' });
    s.text('File name: my-first-file', { x: s.cx + u * 24, y: s.cy + u * 20, size: u * 5, font: 'mono', at: '#name' });
    s.text('RAM  →  disk  =  safe', { y: s.cy + u * 32, size: u * 6, font: 'hand', color: 'green', at: '#disk' });
  },

  find(s) {
    const u = U(s);
    const xs = s.row(3, { width: s.safe.w * 0.78 });
    s.icon('folder-open', { x: xs[0], y: s.cy - u * 6, size: u * 16, color: 'yellow', label: 'File Explorer: same path', at: '#find' });
    s.icon('search', { x: xs[1], y: s.cy - u * 6, size: u * 16, color: 'blue', label: 'or the search box', at: '#search' });
    s.icon('power', { x: xs[2], y: s.cy - u * 6, size: u * 16, color: 'red', label: 'Start › Power › Shut down', at: '#power' });
    s.text('never just pull the plug', { y: s.cy + u * 24, size: u * 6, font: 'hand', color: 'red', at: 'Never' });
  },

  summary(s) {
    const u = U(s);
    s.list([
      { text: 'Windows = the operating system', icon: 'app-window', at: 0.3 },
      { text: 'minimise, maximise, close, move, resize', icon: 'square-mouse-pointer', at: 0.8 },
      { text: 'BSCS › Semester-1 › subject folders', icon: 'folder-tree', at: '#recap' },
      { text: 'Ctrl + S, then find it again', icon: 'save', at: 'Bibi' },
    ], { x: s.cx - u * 50, y: s.cy - u * 18, size: u * 6, card: false });
  },
};
