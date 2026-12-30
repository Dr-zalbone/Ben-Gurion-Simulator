// Run: node test.js. Checks the content, then plays thousands of games to check balance and endings.
const assert = require('assert');
const { SIDES, CARDS } = require('./js/content.js');
const { PEOPLE, portrait } = require('./js/people.js');
const E = require('./js/engine.js');

for (const side in CARDS) {
  for (const c of CARDS[side]) {
    assert(PEOPLE[c.who], `unknown character ${c.who}`);
    assert(c.d.includes(String(Math.floor(c.y))), `date mismatch: ${c.d} / ${c.y}`);
    for (const o of [c.L, c.R]) assert(o[0] && o[1].length === 4 && o[1].every(Number.isFinite), c.d);
    assert(c.t && c.h);
  }
}
for (const id in PEOPLE) assert(!/undefined|NaN/.test(portrait(id)), id);

// Players: random; careful (keeps meters near the middle); goal-driven (picks a flag path, careful otherwise).
const dist = (g, o) => Math.max(...o[1].map((v, n) => Math.abs(g.stats[n] + v - 50)));
const careful = (g, c) => (dist(g, c.L) + Math.random() * 6 < dist(g, c.R) + Math.random() * 6 ? 'L' : 'R');
const play = (side, pick) => {
  const g = E.start(side, SIDES, CARDS);
  while (!g.ending) g.last = E.choose(g, pick(g, E.card(g)), SIDES);
  return g;
};
const N = 6000;
for (const side in CARDS) {
  const seen = {}, rate = {};
  const bots = {
    random: () => (Math.random() < 0.5 ? 'L' : 'R'),
    careful,
  };
  for (const f of new Set(CARDS[side].flatMap(c => [c.L[2], c.R[2]]).filter(Boolean)))
    bots['goal:' + f] = (g, c) => (c.L[2] === f ? 'L' : c.R[2] === f ? 'R' : careful(g, c));
  for (const b in bots) {
    let won = 0, len = 0;
    for (let i = 0; i < N; i++) {
      const g = play(side, bots[b]);
      seen[g.ending.id] = (seen[g.ending.id] || 0) + 1;
      if (g.ending.kind !== 'lost') won++;
      len += g.log.length;
    }
    rate[b] = Math.round(100 * won / N) + '% / ' + (len / N).toFixed(1) + ' cards';
  }
  // Always pushing one meter one way must reach that meter's ending.
  for (let n = 0; n < 4; n++) for (const s of [1, -1]) for (let i = 0; i < 50; i++) {
    const g = play(side, (g, c) => (s * (c.L[1][n] - c.R[1][n]) > 0 ? 'L' : 'R'));
    seen[g.ending.id] = (seen[g.ending.id] || 0) + 1;
  }
  console.log(side, CARDS[side].length + ' cards', rate);
  const all = E.endings(side, SIDES), missing = all.filter(e => !seen[e.id]);
  console.log('  ', all.map(e => `${e.id}:${seen[e.id] || 0}`).join('  '));
  assert(!missing.length, 'unreachable endings: ' + missing.map(e => e.id));
  assert(parseInt(rate.random) < 50 && parseInt(rate.careful) > 60, 'balance is off for ' + side);
}
console.log('OK');
