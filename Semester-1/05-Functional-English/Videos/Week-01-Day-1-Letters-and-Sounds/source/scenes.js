// Functional English (EN1317) Week 1 Day 1: Letters and Sounds
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.title('Letters and Sounds', { y: s.safe.top + s.safe.h * 0.1, size: u * 10, at: -1 });
    s.text('"I am very like cricket."', { id: 'imran', y: s.cy - u * 6, size: u * 9, font: 'hand', at: 0.3 });
    s.text('3 mistakes', { x: s.cx - u * 40, y: s.cy + u * 14, size: u * 6, color: 'red', at: '#mistakes' });
    s.text('everyone understood ✓', { x: s.cx + u * 35, y: s.cy + u * 14, size: u * 6, color: 'green', at: 'understood' });
    s.text('Mistakes are the price of speaking. Pay it.', { y: s.safe.bottom - u * 6, size: u * 6, color: 'accent', at: '#price' });
  },

  alphabet(s) {
    const u = U(s);
    s.camera([]);
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const cols = 13, xs = s.row(cols, { width: s.safe.w * 0.9 });
    s.quiet();
    letters.forEach((L, i) => {
      const row = Math.floor(i / cols), x = xs[i % cols], y = s.cy - u * 18 + row * u * 22;
      s.text(L, { x, y, size: u * 8, at: 0.2 + i * 0.12, sfx: i === 0 });
      s.text(L.toLowerCase(), { x, y: y + u * 9, size: u * 6, color: 'accent', at: '#caps' });
    });
    s.text('A → Z: dictionary order', { y: s.safe.bottom - u * 4, size: u * 5.5, color: 'muted', at: '#order' });
  },

  sounds(s) {
    const u = U(s);
    s.box('letter = what you WRITE', { x: s.cx - u * 40, y: s.safe.top + u * 8, size: u * 5.5, icon: 'pen-line', color: 'blue', at: 0.3 });
    s.box('sound = what you SAY', { x: s.cx + u * 40, y: s.safe.top + u * 8, size: u * 5.5, icon: 'volume-2', color: 'green', at: '#rule' });
    s.text('cat (k sound)   ·   city (s sound)', { y: s.cy + u * 6, size: u * 8, at: '#c' });
    s.text('to · too · two', { y: s.cy + u * 26, size: u * 8, font: 'hand', color: 'orange', at: '#too' });
  },

  silent(s) {
    const u = U(s);
    const xs = s.row(3, { width: s.safe.w * 0.8 });
    [['knife', 'k', '#knife'], ['write', 'w', '#write'], ['hour', 'h', '#hour']].forEach(([w, l, at], i) => {
      s.text(w, { id: `w${i}`, x: xs[i], y: s.cy - u * 10, size: u * 11, at: i ? at : 0.3 });
      s.text(`silent ${l}`, { x: xs[i], y: s.cy + u * 8, size: u * 5, color: 'red', at });
    });
    s.icon('book-open', { x: s.cx, y: s.safe.bottom - u * 12, size: u * 10, color: 'orange', label: 'spelling = a history book', at: '#history' });
  },

  vowels(s) {
    const u = U(s);
    const xs = s.row(5, { width: s.safe.w * 0.6 });
    'aeiou'.split('').forEach((v, i) => s.circle({ x: xs[i], y: s.safe.top + u * 10, r: u * 7, label: v, color: 'orange', at: 0.2 + i * 0.4 }));
    s.text('vowels', { x: s.cx + u * 50, y: s.safe.top + u * 10, size: u * 5, color: 'orange', at: 0.2 });
    s.text('b c d f g h j k l m n p q r s t v w x y z = consonants', { y: s.cy - u * 4, size: u * 4.5, color: 'muted', at: '#cons' });
    s.box('short a:  cat', { x: s.cx - u * 35, y: s.cy + u * 20, size: u * 7, color: 'blue', at: '#short' });
    s.box('long a:  cake', { x: s.cx + u * 35, y: s.cy + u * 20, size: u * 7, color: 'green', at: '#long' });
  },

  magic(s) {
    const u = U(s);
    s.title('magic e', { y: s.safe.top + u * 6, size: u * 8, at: 0.2 });
    const pairs = [['hop', 'hope', '#hop'], ['kit', 'kite', '#kite'], ['cut', 'cute', '#cute'], ['not', 'note', '#note']];
    pairs.forEach(([a, b, at], i) => {
      const y = s.cy - u * 18 + i * u * 13;
      s.text(a, { id: `a${i}`, x: s.cx - u * 30, y, size: u * 8, font: 'mono', at });
      s.arrow([s.cx - u * 18, y], [s.cx + u * 10, y], { at });
      s.text(b, { x: s.cx + u * 26, y, size: u * 8, font: 'mono', at });
    });
  },

  stress(s) {
    const u = U(s);
    const xs = s.row(3, { width: s.safe.w * 0.6 });
    ['com', 'PU', 'ter'].forEach((p, i) => s.box(p, { id: `p${i}`, x: xs[i], y: s.cy - u * 12, size: u * (i === 1 ? 11 : 7), color: i === 1 ? 'orange' : 'blue', at: i === 0 ? 0.3 : `#clap` }));
    s.text('3 syllables', { y: s.cy + u * 6, size: u * 5, color: 'muted', at: '#clap' });
    s.annotate('p1', { type: 'circle', color: 'red', at: '#stress' });
    s.text('com-PU-ter  ✓      COM-pu-ter  ✗', { y: s.cy + u * 20, size: u * 6, at: '#right' });
  },

  summary(s) {
    const u = U(s);
    s.list([{ text: 'letters are written, sounds are said', icon: 'pen-line', at: 0.2 }, { text: 'vowels: a e i o u', icon: 'circle', at: 'vowels' },
      { text: 'magic e: hop → hope', icon: 'sparkles', at: 'magic' }, { text: 'listen for the *stress*', icon: 'ear', at: 'stress' }],
      { x: s.cx - u * 45, y: s.cy - u * 24, size: u * 6, card: false });
  },
};
