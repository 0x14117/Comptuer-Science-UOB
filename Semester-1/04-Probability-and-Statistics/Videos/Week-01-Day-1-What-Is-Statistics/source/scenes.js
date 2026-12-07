// Probability and Statistics (ST1213) Week 1 Day 1: What Is Statistics?
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

export default {
  intro(s) {
    const u = U(s);
    s.title('What Is Statistics?', { y: s.safe.top + s.safe.h * 0.1, size: u * 10, at: -1 });
    s.icon('mountain', { x: s.cx - u * 45, y: s.cy, size: u * 20, color: 'green', label: '3 hours up', at: 0.5 });
    s.icon('house', { x: s.cx, y: s.cy, size: u * 14, color: 'orange', label: '7 people', at: 'house' });
    s.list([{ text: 'school', icon: 'school', at: 'school' }, { text: 'road', icon: 'route', at: 'road' }, { text: 'doctor', icon: 'stethoscope', at: 'doctor' }],
      { x: s.cx + u * 32, y: s.cy - u * 18, size: u * 5, card: false });
    s.text('STATISTICS = learning from data', { y: s.safe.bottom - u * 6, size: u * 7, color: 'accent', at: '#def' });
  },

  question(s) {
    const u = U(s);
    s.box('Baba: "lambs are bigger now"', { x: s.cx - u * 40, y: s.cy - u * 18, size: u * 5, icon: 'message-circle', color: 'blue', at: 0.2 });
    s.box('Bibi: "you only remember the big ones"', { x: s.cx + u * 36, y: s.cy - u * 2, size: u * 5, icon: 'message-circle', color: 'purple', at: '#bibi' });
    s.icon('book-open', { x: s.cx, y: s.cy + u * 26, size: u * 14, color: 'orange', label: 'the flock book: 40 years of notes', at: '#book' });
  },

  steps(s) {
    const u = U(s);
    const xs = s.row(4, { width: s.safe.w * 0.86 });
    [['Ask', 'circle-help', '#ask'], ['Collect', 'clipboard-list', '#collect'], ['Analyse', 'chart-column', '#analyse'], ['Answer', 'badge-check', '#answer']].forEach(([l, icon, at], i) => {
      s.box(`${i + 1}. ${l}`, { id: `s${i}`, x: xs[i], y: s.cy - u * 4, size: u * 6, icon, color: ['blue', 'green', 'orange', 'purple'][i], at: i ? at : 0.3 });
      if (i) s.arrow(`s${i - 1}`, `s${i}`, { at });
    });
    s.text('+ how sure you are', { x: xs[3], y: s.cy + u * 18, size: u * 5, color: 'accent', at: 'sure' });
  },

  table(s) {
    const u = U(s);
    s.camera([]);
    const cols = ['Lamb', 'Sex', 'Colour', 'Weight (kg)', 'Twin?'];
    const rows = [['Gul', 'female', 'white', '3.8', 'yes'], ['Bahar', 'female', 'white', '3.5', 'yes'], ['Kala', 'male', 'black', '4.6', 'no'], ['Spotty', 'male', 'spotted', '4.1', 'no']];
    const xs = s.row(5, { width: s.safe.w * 0.84 }), y0 = s.cy - u * 22, rh = u * 11;
    cols.forEach((c, j) => s.text(c, { x: xs[j], y: y0, size: u * 5, bold: true, color: 'accent', at: 0.2, sfx: false }));
    rows.forEach((r, i) => r.forEach((v, j) => s.text(v, { x: xs[j], y: y0 + rh * (i + 1), size: u * 5, at: 0.4, sfx: false })));
    const W = s.safe.w * 0.9;
    s.annotate({ x: s.cx, y: y0 + rh * 3, w: W, h: rh * 0.9 }, { type: 'box', color: 'green', at: '#rows' });
    s.text('row = case (one lamb)', { x: s.cx - u * 40, y: s.safe.bottom - u * 4, size: u * 5, color: 'green', at: '#rows' });
    s.annotate({ x: xs[3], y: s.cy, w: u * 26, h: rh * 5.2 }, { type: 'box', color: 'orange', at: '#cols' });
    s.text('column = variable', { x: s.cx + u * 40, y: s.safe.bottom - u * 4, size: u * 5, color: 'orange', at: '#cols' });
  },

  kinds(s) {
    const u = U(s);
    const xs = s.row(2, { width: s.safe.w * 0.6 });
    s.box('Categorical', { x: xs[0], y: s.cy - u * 22, size: u * 7, icon: 'shapes', color: 'purple', at: 0.2 });
    s.text('groups: colour, sex', { x: xs[0], y: s.cy - u * 6, size: u * 5, color: 'muted', at: '#cat' });
    s.box('Numerical', { x: xs[1], y: s.cy - u * 22, size: u * 7, icon: 'ruler', color: 'blue', at: '#num' });
    s.text('amounts: 3.8 kg', { x: xs[1], y: s.cy - u * 6, size: u * 5, color: 'muted', at: '#num' });
    s.text('Test: can you *average* it?', { y: s.cy + u * 12, size: u * 7, at: '#test' });
    s.text('phone number 0300 1234567 → categorical', { y: s.cy + u * 28, size: u * 5, font: 'mono', at: '#phone' });
  },

  tree(s) {
    const u = U(s);
    s.camera([]);
    const y1 = s.safe.top + u * 4, y2 = s.cy - u * 8, y3 = s.cy + u * 22;
    s.box('DATA', { id: 'd', x: s.cx, y: y1, size: u * 6, color: 'ink', at: 0.1 });
    s.box('CATEGORICAL', { id: 'c', x: s.cx - u * 45, y: y2, size: u * 5, color: 'purple', at: 0.1 });
    s.box('NUMERICAL', { id: 'n', x: s.cx + u * 45, y: y2, size: u * 5, color: 'blue', at: 0.1 });
    s.arrow('d', 'c', { at: 0.1 }); s.arrow('d', 'n', { at: 0.1 });
    const leaf = (id, from, x, l, note, at, color) => {
      s.box(l, { id, x, y: y3, size: u * 4.6, color, at });
      s.text(note, { x, y: y3 + u * 12, size: u * 4, color: 'muted', at });
      s.arrow(from, id, { at });
    };
    leaf('ds', 'n', s.cx + u * 25, 'DISCRETE', 'counted: lambs', '#disc', 'blue');
    leaf('ct', 'n', s.cx + u * 65, 'CONTINUOUS', 'measured: weight', '#cont', 'blue');
    leaf('nm', 'c', s.cx - u * 65, 'NOMINAL', 'no order: colour', '#nom', 'purple');
    leaf('od', 'c', s.cx - u * 25, 'ORDINAL', 'in order: grades', '#ord', 'purple');
  },

  matters(s) {
    const u = U(s);
    s.text('The kind of data decides what you can do', { y: s.safe.top + u * 6, size: u * 6, at: 0.2 });
    s.text('★★★★☆', { y: s.cy, size: u * 16, color: 'accent', at: '#stars' });
    s.text('"average 3.7 stars"', { id: 'avg', y: s.cy + u * 20, size: u * 7, font: 'hand', at: '#stars' });
    s.annotate('avg', { type: 'strike', color: 'red', at: 'ordinal' });
  },

  summary(s) {
    const u = U(s);
    s.list([{ text: 'Ask → Collect → Analyse → Answer', icon: 'list-ordered', at: 0.2 }, { text: 'rows are *cases*, columns are *variables*', icon: 'table', at: 'rows' },
      { text: 'kind of data decides what you can do', icon: 'shapes', at: 'kind' }], { x: s.cx - u * 60, y: s.cy - u * 20, size: u * 6, card: false });
  },
};
