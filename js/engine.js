// Game rules only: no page code, so test.js can run it in Node.
const Engine = {
  difficulty: 1.25, // multiplies every meter change
  start(side, S, C, rnd = Math.random) {
    const deck = C[side].filter(c => c.k || rnd() < 0.5).sort((a, b) => a.y - b.y);
    return { side, deck, i: 0, stats: [50, 50, 50, 50], flags: {}, log: [], ending: null };
  },
  card(g) { return g.deck[g.i]; },
  // dir: 'L' or 'R'. Updates g, and sets g.ending when the game is over.
  choose(g, dir, S) {
    const c = g.deck[g.i], [label, fx, flags] = c[dir];
    fx.forEach((v, n) => { g.stats[n] = Math.max(0, Math.min(100, g.stats[n] + Math.round(v * Engine.difficulty))); });
    if (flags) flags.split(' ').forEach(f => { g.flags[f] = (g.flags[f] || 0) + 1; });
    g.log.push({ d: c.d, who: c.who, label, h: c.h });
    const n = g.stats.findIndex(v => v <= 0 || v >= 100);
    if (n >= 0) {
      const hi = g.stats[n] >= 100 ? 1 : 0, [title, t] = S[g.side].lose[n][hi];
      g.ending = { id: `${g.side[0]}-lose-${n}-${hi}`, kind: 'lost', title, t, meter: n, hi };
      return g;
    }
    do g.i++; while (g.i < g.deck.length && g.deck[g.i].need && !g.flags[g.deck[g.i].need]);
    if (g.i >= g.deck.length) g.ending = S[g.side].win.find(e => !e.if || e.if(g.stats, g.flags));
    return g;
  },
  endings(side, S) {
    const s = S[side];
    return [
      ...s.win.map(e => ({ id: e.id, title: e.title, kind: e.kind })),
      ...s.lose.flatMap((pair, n) => pair.map(([title], hi) => ({ id: `${side[0]}-lose-${n}-${hi}`, title, kind: 'lost' }))),
    ];
  },
};
if (typeof module !== 'undefined') module.exports = Engine;
