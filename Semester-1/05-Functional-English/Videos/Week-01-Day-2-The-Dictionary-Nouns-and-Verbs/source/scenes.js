// Functional English (EN1317) Week 1 Day 2: The Dictionary, Nouns and Verbs
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.title('The Dictionary, Nouns and Verbs', { y: s.safe.top + s.safe.h * 0.08, size: u * 8, at: -1 });
    s.icon('book', { x: s.cx - u * 35, y: s.cy + u * 4, size: u * 22, color: 'red', label: 'Peshawar, a year of savings', at: 0.3 });
    s.icon('smartphone', { x: s.cx + u * 35, y: s.cy + u * 4, size: u * 18, color: 'blue', label: 'free, and it speaks', at: '#phone' });
    s.text('same method', { y: s.safe.bottom - u * 4, size: u * 6, font: 'hand', color: 'accent', at: 'method' });
  },

  order(s) {
    const u = U(s);
    s.text('sheep · shop · school · sun · sheet', { y: s.safe.top + u * 4, size: u * 6, color: 'muted', at: 0.2 });
    s.list([{ text: '1st letter: all s', at: '#first' }, { text: '2nd letter: c < h < u', at: '#second' }, { text: '3rd, 4th letter: e < o, p < t', at: 'third' }],
      { x: s.safe.left + u * 6, y: s.cy - u * 18, size: u * 5, bullet: 'number', card: false });
    s.list(['school', 'sheep', 'sheet', 'shop', 'sun'], { x: s.cx + u * 30, y: s.cy - u * 22, size: u * 6, bullet: 'arrow', card: false, at: '#answer', stagger: 0.4 });
  },

  guide(s) {
    const u = U(s);
    s.box('', { x: s.cx, y: s.cy + u * 2, w: u * 80, h: u * 60, color: 'ink', at: 0.2, sfx: false });
    s.text('shell', { x: s.cx - u * 30, y: s.cy - u * 22, size: u * 6, color: 'accent', at: 0.4 });
    s.text('shine', { x: s.cx + u * 30, y: s.cy - u * 22, size: u * 6, color: 'accent', at: 0.4 });
    s.list(['shell ...', 'shelter ...', { text: 'shepherd ...', color: 'accent', at: '#check' }, 'shine ...'], { x: s.cx - u * 30, y: s.cy - u * 10, size: u * 5, card: false, bullet: 'dash', at: 0.8 });
    s.text('guide words', { x: s.cx + u * 62, y: s.cy - u * 22, size: u * 5, color: 'muted', at: 0.4 });
  },

  entry(s) {
    const u = U(s);
    s.camera([]);
    const L = s.safe.left + u * 8, y0 = s.cy - u * 22;
    s.text('one dictionary entry', { y: s.safe.top + u * 4, size: u * 6, color: 'muted', at: 0.2 });
    s.text('shepherd', { x: L, y: y0, align: 'left', size: u * 8, bold: true, at: '#spell' });
    s.text('/ˈʃep.əd/', { x: L + u * 50, y: y0, align: 'left', size: u * 6, font: 'mono', color: 'blue', at: '#say' });
    s.text('noun', { x: L + u * 100, y: y0, align: 'left', size: u * 6, color: 'purple', at: '#pos' });
    s.text('a person whose job is to take care of sheep', { x: L, y: y0 + u * 16, align: 'left', size: u * 5.5, at: '#mean' });
    s.text('► My grandfather has been a shepherd for forty years.', { x: L, y: y0 + u * 30, align: 'left', size: u * 5, font: 'hand', color: 'accent', at: '#ex' });
    s.text('spelling · say it · kind of word · meaning · example', { y: s.safe.bottom - u * 4, size: u * 4.5, color: 'muted', at: '#ex' });
  },

  nouns(s) {
    const u = U(s);
    const xs = s.row(4, { width: s.safe.w * 0.86 });
    s.text('noun = a naming word', { y: s.safe.top + u * 4, size: u * 7, bold: true, at: 0.2 });
    [['person', 'user', 'teacher'], ['place', 'map-pin', 'village'], ['thing', 'book', 'phone'], ['idea', 'lightbulb', 'freedom']].forEach(([k, icon, ex], i) =>
      s.icon(icon, { x: xs[i], y: s.cy - u * 14, size: u * 12, color: ['blue', 'green', 'orange', 'purple'][i], label: `${k}: ${ex}`, at: '#kinds' }));
    s.text('a / an / the  + noun', { y: s.cy + u * 10, size: u * 6, at: '#test' });
    s.text('a village  →  *Daggar*  (capital!)', { y: s.cy + u * 26, size: u * 6, color: 'accent', at: '#proper' });
  },

  verbs(s) {
    const u = U(s);
    s.list(['run', 'write', 'is'], { x: s.safe.left + u * 8, y: s.cy - u * 24, size: u * 7, bullet: 'arrow', card: false, at: 0.4, stagger: 0.6 });
    s.text('to ___   /   I ___', { x: s.safe.left + u * 30, y: s.cy + u * 20, size: u * 6, color: 'muted', at: '#to' });
    s.text('The tea in the cup.  ✗', { x: s.cx + u * 30, y: s.cy - u * 8, size: u * 6.5, color: 'red', at: '#bad' });
    s.text('The tea *is* hot.  ✓', { x: s.cx + u * 30, y: s.cy + u * 10, size: u * 6.5, color: 'green', at: '#good' });
    s.text('every sentence needs a verb', { x: s.cx + u * 30, y: s.cy - u * 26, size: u * 5, color: 'accent', at: '#need' });
  },

  two(s) {
    const u = U(s);
    s.text('one word, two jobs', { y: s.safe.top + u * 4, size: u * 7, bold: true, at: 0.2 });
    s.text('The *print* is too small.', { y: s.cy - u * 14, size: u * 8, at: '#n' });
    s.box('noun', { x: s.cx + u * 60, y: s.cy - u * 14, size: u * 5, color: 'purple', at: '#n' });
    s.text('*Print* the page.', { y: s.cy + u * 8, size: u * 8, at: '#v' });
    s.box('verb', { x: s.cx + u * 60, y: s.cy + u * 8, size: u * 5, color: 'green', at: '#v' });
    s.text('the sentence decides', { y: s.safe.bottom - u * 4, size: u * 6, font: 'hand', color: 'accent', at: 'decides' });
  },

  summary(s) {
    const u = U(s);
    s.list([{ text: 'alphabetical order + guide words', icon: 'arrow-down-a-z', at: 0.2 }, { text: 'read the *example*', icon: 'quote', at: 'example' },
      { text: 'nouns name, verbs do', icon: 'tag', at: 'Nouns' }, { text: 'every sentence needs a verb', icon: 'check', at: 'every' }],
      { x: s.cx - u * 50, y: s.cy - u * 24, size: u * 6, card: false });
  },
};
