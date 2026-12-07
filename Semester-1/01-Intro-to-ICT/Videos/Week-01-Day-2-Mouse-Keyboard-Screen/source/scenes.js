// ICT (CS1316) Week 1 Day 2: The Parts You Touch
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;
const key = (s, u, label, x, y, at, color = 'blue', w = 14) => s.box(label, { x, y, size: u * 5, minW: u * w, color, at, font: 'mono' });

export default {
  intro(s) {
    const u = U(s);
    s.title('The Parts You Touch', { y: s.safe.top + s.safe.h * 0.1, size: u * 9, at: -1 });
    s.icon('cpu', { x: s.cx - u * 40, y: s.cy + u * 4, size: u * 18, color: 'blue', label: 'body (hardware)', at: 0.4 });
    s.icon('file-code', { x: s.cx + u * 40, y: s.cy + u * 4, size: u * 18, color: 'purple', label: 'mind (programs)', at: '#mind' });
    s.text('+', { x: s.cx, y: s.cy, size: u * 12, at: '#mind' });
  },

  hardware(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.62 });
    s.box('HARDWARE: you can touch it', { x: xs[0], y: s.safe.top + u * 8, size: u * 5.5, color: 'blue', at: 0.2 });
    s.list([{ text: 'keyboard', icon: 'keyboard' }, { text: 'mouse', icon: 'mouse' }, { text: 'screen', icon: 'monitor' }], { x: xs[0] - u * 18, y: s.cy - u * 10, size: u * 5.5, at: 'keyboard', stagger: 0.5 });
    s.box('SOFTWARE: the programs', { x: xs[1], y: s.safe.top + u * 8, size: u * 5.5, color: 'purple', at: '#soft' });
    s.list([{ text: 'Windows', icon: 'app-window' }, { text: 'Chrome', icon: 'globe' }, { text: 'WhatsApp', icon: 'message-circle' }], { x: xs[1] - u * 18, y: s.cy - u * 10, size: u * 5.5, at: 'Windows', stagger: 0.5 });
    s.text('body + mind', { y: s.safe.bottom - u * 6, size: u * 7, font: 'hand', color: 'accent', at: '#rule' });
  },

  parts(s) {
    const u = U(s);
    s.camera([]);
    s.text('input  →  process  →  output', { y: s.safe.top + u * 4, size: u * 6, color: 'muted', at: 0.2 });
    const y = s.cy;
    s.box('INPUT', { id: 'in', x: s.cx - u * 60, y: y - u * 26, size: u * 5.5, color: 'green', at: '#input' });
    ['keyboard', 'mouse', 'mic', 'webcam'].forEach((n, i) => s.icon(['keyboard', 'mouse', 'mic', 'webcam'][i], { x: s.cx - u * 72 + (i % 2) * u * 24, y: y - u * 6 + Math.floor(i / 2) * u * 22, size: u * 9, color: 'green', label: n, at: '#input' }));
    s.box('CPU: the brain', { id: 'cpu', x: s.cx, y, size: u * 6, icon: 'cpu', color: 'blue', at: '#cpu' });
    s.box('OUTPUT', { id: 'out', x: s.cx + u * 60, y: y - u * 26, size: u * 5.5, color: 'purple', at: '#output' });
    ['monitor', 'speaker', 'printer'].forEach((n, i) => s.icon(n, { x: s.cx + u * 48 + (i % 2) * u * 24, y: y - u * 6 + Math.floor(i / 2) * u * 22, size: u * 9, color: 'purple', label: n, at: '#output' }));
    s.arrow([s.cx - u * 44, y], 'cpu', { at: '#cpu' }); s.arrow('cpu', [s.cx + u * 40, y], { at: '#cpu' });
  },

  memory(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.box('RAM', { id: 'ram', x: xs[0], y: s.cy - u * 14, size: u * 8, icon: 'memory-stick', color: 'orange', at: 0.2 });
    s.text('short-term: work in progress', { x: xs[0], y: s.cy + u * 4, size: u * 4.8, color: 'muted', at: 0.2 });
    s.text('power off → forgotten!', { x: xs[0], y: s.cy + u * 14, size: u * 5, color: 'red', at: '#lost' });
    s.box('Hard disk / SSD', { x: xs[1], y: s.cy - u * 14, size: u * 7, icon: 'hard-drive', color: 'green', at: '#disk' });
    s.text('long-term: keeps your files', { x: xs[1], y: s.cy + u * 4, size: u * 4.8, color: 'muted', at: '#disk' });
    s.box('Ctrl + S  = save often', { y: s.safe.bottom - u * 16, size: u * 6, icon: 'save', color: 'accent', at: '#save' });
  },

  mouse(s) {
    const u = U(s);
    s.icon('mouse', { x: s.cx - u * 55, y: s.cy, size: u * 22, color: 'blue', at: 0.2 });
    s.list([{ text: 'click → select', at: '#click' }, { text: 'double-click → open', at: '#double' }, { text: 'right-click → menu', at: '#right' },
      { text: 'drag → move', at: '#drag' }, { text: 'scroll → move the page', at: '#scroll' }], { x: s.cx - u * 25, y: s.cy - u * 26, size: u * 6, bullet: 'arrow', card: false });
  },

  keys(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    key(s, u, '⌫ Backspace', xs[0], s.cy - u * 16, 0.2, 'red', 30);
    s.text('deletes LEFT ←', { x: xs[0], y: s.cy - u * 2, size: u * 5, color: 'muted', at: 0.2 });
    key(s, u, 'Delete', xs[1], s.cy - u * 16, '#del', 'red', 30);
    s.text('deletes RIGHT →', { x: xs[1], y: s.cy - u * 2, size: u * 5, color: 'muted', at: '#del' });
    key(s, u, '⇧ Shift', xs[0], s.cy + u * 18, '#shift', 'blue', 30);
    s.text('one CAPITAL', { x: xs[0], y: s.cy + u * 32, size: u * 5, color: 'muted', at: '#shift' });
    key(s, u, '↵ Enter', xs[1], s.cy + u * 18, '#enter', 'green', 30);
    s.text('new line', { x: xs[1], y: s.cy + u * 32, size: u * 5, color: 'muted', at: '#enter' });
  },

  shortcuts(s) {
    const u = U(s);
    s.text('5 shortcuts', { y: s.safe.top + u * 4, size: u * 7, at: 0.2 });
    const rows = [['Ctrl + S', 'save', '#s'], ['Ctrl + C', 'copy', '#c'], ['Ctrl + V', 'paste', '#v'], ['Ctrl + Z', 'undo', '#z'], ['Alt + Tab', 'switch windows', '#tab']];
    rows.forEach(([k, what, at], i) => {
      const y = s.cy - u * 22 + i * u * 13;
      key(s, u, k, s.cx - u * 22, y, at, 'blue', 26);
      s.text(what, { x: s.cx + u * 4, y, size: u * 6, align: 'left', at });
    });
  },

  summary(s) {
    const u = U(s);
    s.list([{ text: 'hardware = body, software = mind', icon: 'cpu', at: 0.2 }, { text: '*input* in, *output* out', icon: 'arrow-right-left', at: 'input' },
      { text: 'save with Ctrl + S', icon: 'save', at: 'save' }], { x: s.cx - u * 50, y: s.cy - u * 20, size: u * 6.5, card: false });
  },
};
