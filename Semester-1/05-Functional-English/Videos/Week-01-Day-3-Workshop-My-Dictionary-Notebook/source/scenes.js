// Functional English Week 1 Day 3: Workshop, my dictionary notebook
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('My Dictionary Notebook', { y: s.safe.top + s.safe.h * 0.08, size: u * 9, at: -1 });
    s.text('10 words on the board: first to find them all wins', { y: s.cy - u * 26, size: u * 5.5, color: 'muted', at: 0.4 });
    s.icon('timer', { x: s.cx - u * 40, y: s.cy - u * 4, size: u * 18, color: 'orange', label: 'Sana: 4 minutes', at: '#sana' });
    s.icon('book-open-text', { x: s.cx + u * 40, y: s.cy - u * 4, size: u * 18, color: 'blue', label: 'example sentences read: 0', at: '#prize' });
    s.text('find it = start   ·   use it = finish', { y: s.cy + u * 30, size: u * 6.5, font: 'hand', color: 'accent', at: '#use' });
  },

  notebook(s) {
    const u = U(s);
    s.camera([]);
    s.text('MY WORDS: five a day', { y: s.safe.top + u * 4, size: u * 7, bold: true, at: 0.2 });
    const cols = [['word + stress', 'SHEP-herd', '#word', 'blue'], ['meaning', 'a person who looks after sheep', '#meaning', 'green'], ['Urdu', 'چرواہا', '#urdu', 'orange'], ['my own sentence', 'My grandfather is a shepherd.', '#own', 'purple']];
    const xs = s.row(4, { width: s.safe.w * 0.84 });
    cols.forEach(([h, ex, at, c], i) => {
      s.box(h, { x: xs[i], y: s.cy - u * 14, size: u * 5, color: c, at: i ? at : '#cols' });
      s.text(ex, { x: xs[i], y: s.cy + u * 6, size: u * 4.3, maxWidth: u * 36, at });
    });
    s.text('SHEP-herd', { y: s.cy + u * 28, size: u * 9, color: 'accent', at: '#caps' });
  },

  connect(s) {
    const u = U(s);
    s.camera([]);
    s.text('shortlisted', { y: s.safe.top + u * 8, size: u * 10, bold: true, at: 0.2 });
    s.text('= chosen as a small group for the next step', { y: s.cy - u * 10, size: u * 5.5, color: 'muted', at: 0.6 });
    s.text('"Laila was shortlisted to read at assembly."', { y: s.cy + u * 8, size: u * 6, font: 'hand', color: 'green', at: '#laila' });
    s.text('your own life → 10× easier to remember', { y: s.cy + u * 28, size: u * 6, color: 'accent', at: '#better' });
  },

  race(s) {
    const u = U(s);
    s.camera([]);
    const words = ['daily', 'doctor', 'dose', 'side', 'swallow', 'symptom', 'tablet', 'take', 'warning', 'water'];
    words.forEach((w, i) => s.text(`${i + 1}. ${w}`, { x: s.cx - u * 70 + Math.floor(i / 5) * u * 40, y: s.cy - u * 24 + (i % 5) * u * 11, size: u * 5.5, align: 'left', at: '#order' }));
    s.box('part of speech + stress', { x: s.cx + u * 50, y: s.cy - u * 10, size: u * 5.5, color: 'blue', at: '#find' });
    s.icon('timer', { x: s.cx + u * 50, y: s.cy + u * 16, size: u * 12, color: 'orange', label: 'faster next week', at: '#again' });
  },

  hunt(s) {
    const u = U(s);
    s.camera([]);
    const L = s.cx - u * 75;
    s.text('Baba opens the gate and counts the sheep.', { x: L, y: s.cy - u * 26, align: 'left', size: u * 6.5, at: 0.2 });
    s.text('nouns:  *Baba*  *gate*  *sheep*', { x: L, y: s.cy - u * 10, align: 'left', size: u * 6.5, mark: 'green', at: '#circle' });
    s.text('verbs:  *opens*  *counts*', { x: L, y: s.cy + u * 4, align: 'left', size: u * 6.5, mark: 'orange', at: '#line' });
    s.text('The family lives in *Daggar*, in *Buner*.', { x: L, y: s.cy + u * 22, align: 'left', size: u * 6.5, mark: 'blue', at: '#proper' });
    s.text('proper nouns: capital letters', { x: L, y: s.cy + u * 34, align: 'left', size: u * 5.5, color: 'blue', at: '#proper' });
  },

  record(s) {
    const u = U(s);
    s.camera([]);
    s.icon('mic', { x: s.cx - u * 60, y: s.cy - u * 4, size: u * 20, color: 'red', label: 'English Week 1', at: 0.3 });
    s.list([
      { text: 'the alphabet, A to Z', icon: 'case-sensitive', at: '#abc' },
      { text: 'ten words, right stress', icon: 'audio-lines', at: '#ten' },
      { text: 'three sentences about you', icon: 'message-circle', at: '#three' },
      { text: 'listen, honestly', icon: 'headphones', at: '#listen' },
    ], { x: s.cx - u * 24, y: s.cy - u * 20, size: u * 6, card: false });
    s.text('keep it for week 16', { x: s.cx + u * 20, y: s.cy + u * 32, size: u * 6, font: 'hand', color: 'accent', at: '#keep' });
  },

  summary(s) {
    const u = U(s);
    s.list([
      { text: 'five words a day, four columns', icon: 'notebook-pen', at: 0.3 },
      { text: 'stressed syllable in CAPITALS', icon: 'case-upper', at: 0.9 },
      { text: 'a sentence from your own life', icon: 'heart', at: '#recap' },
      { text: 'record, listen, improve', icon: 'mic', at: 'sentence' },
    ], { x: s.cx - u * 50, y: s.cy - u * 18, size: u * 6, card: false });
  },
};
