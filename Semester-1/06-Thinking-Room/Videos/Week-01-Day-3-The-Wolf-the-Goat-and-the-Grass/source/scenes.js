// The Thinking Room Week 1 Day 3: The wolf, the goat and the grass
const U = (s) => Math.min(s.safe.w, s.safe.h) / 100;

const river = (s, u, at = 0.2) => {
  s.box('', { x: s.cx, y: s.cy + u * 4, w: u * 26, h: u * 66, color: 'blue', at, overlap: true });
  s.text('river', { x: s.cx, y: s.cy + u * 4, size: u * 5, color: 'blue', at });
  s.text('left bank', { x: s.cx - u * 50, y: s.cy - u * 34, size: u * 5, color: 'muted', at });
  s.text('right bank', { x: s.cx + u * 50, y: s.cy - u * 34, size: u * 5, color: 'muted', at });
};

export default {
  intro(s) {
    const u = U(s);
    s.camera([]);
    s.title('The Wolf, the Goat and the Grass', { y: s.safe.top + s.safe.h * 0.06, size: u * 8, at: -1 });
    river(s, u, 0.3);
    s.icon('dog', { x: s.cx - u * 60, y: s.cy - u * 14, size: u * 12, color: 'red', label: 'wolf', at: '#items' });
    s.icon('zodiac-capricorn', { x: s.cx - u * 60, y: s.cy + u * 6, size: u * 12, color: 'yellow', label: 'goat', at: 'goat' });
    s.icon('sprout', { x: s.cx - u * 60, y: s.cy + u * 26, size: u * 12, color: 'green', label: 'grass', at: 'grass' });
    s.icon('sailboat', { x: s.cx - u * 30, y: s.cy + u * 4, size: u * 12, color: 'accent', label: 'him + 1 thing', at: '#boat' });
  },

  rules(s) {
    const u = U(s);
    s.camera([]);
    s.list([
      { text: 'wolf + goat alone → the goat is eaten', icon: 'dog', at: '#wg' },
      { text: 'goat + grass alone → the grass is eaten', icon: 'sprout', at: '#ggr' },
      { text: 'shepherd there → everyone is safe', icon: 'shield-check', at: '#safe' },
    ], { x: s.cx - u * 70, y: s.cy - u * 22, size: u * 6, card: false });
    s.text('which one is in both rules?', { y: s.cy + u * 26, size: u * 7, font: 'hand', color: 'accent', at: '#think' });
  },

  try(s) {
    const u = U(s);
    s.camera([]);
    s.icon('pencil', { x: s.cx, y: s.cy - u * 14, size: u * 20, color: 'accent', label: 'pause and try it', at: 0.2 });
    s.text('stuck = where the thinking happens', { y: s.cy + u * 12, size: u * 6, font: 'hand', at: '#stuck' });
    s.text('hint: the boat can carry something back', { y: s.cy + u * 28, size: u * 6, color: 'blue', at: '#hint' });
  },

  answer(s) {
    const u = U(s);
    s.camera([]);
    const steps = [['1', 'goat →', '#s1', 'yellow'], ['2', '← alone', '#s2', 'muted'], ['3', 'wolf →', '#s3', 'red'], ['4', '← goat back!', '#s4', 'accent'],
      ['5', 'grass →', '#s5', 'green'], ['6', '← alone', '#s6', 'muted'], ['7', 'goat →', '#s7', 'yellow']];
    steps.forEach(([n, t, at, c], i) => {
      const x = s.cx - u * 60 + (i >= 4 ? u * 70 : 0), y = s.cy - u * 26 + (i % 4) * u * 14;
      s.text(`${n}.  ${t}`, { x, y, size: u * 7, align: 'left', color: c, at });
    });
    s.text('7 crossings: the smallest number', { x: s.cx + u * 25, y: s.cy + u * 32, size: u * 6, color: 'accent', at: '#seven' });
  },

  goat(s) {
    const u = U(s);
    s.camera([]);
    s.icon('zodiac-capricorn', { x: s.cx - u * 45, y: s.cy - u * 6, size: u * 22, color: 'yellow', label: 'in both rules: travels 3 times', at: 0.3 });
    s.box('algorithm', { x: s.cx + u * 40, y: s.cy - u * 14, size: u * 7, color: 'blue', at: '#algo' });
    s.text('a list of steps that solves a problem', { x: s.cx + u * 40, y: s.cy + u * 2, size: u * 5, at: '#algo' });
    s.text('program = an algorithm for a computer', { x: s.cx + u * 40, y: s.cy + u * 16, size: u * 5, color: 'accent', at: 'program' });
  },

  summary(s) {
    const u = U(s);
    s.camera([]);
    s.text('one step back,', { y: s.cy - u * 14, size: u * 10, font: 'hand', at: 0.2 });
    s.text('two steps forward', { y: s.cy + u * 4, size: u * 10, font: 'hand', color: 'accent', at: 'forward' });
    s.text('where could that help you?', { y: s.cy + u * 26, size: u * 6, color: 'muted', at: '#recap' });
  },
};
