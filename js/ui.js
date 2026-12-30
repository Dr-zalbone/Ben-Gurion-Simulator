(() => {
  const app = document.getElementById('app'), root = document.documentElement;
  const KIND = { history: 'What really happened', whatif: 'What if? This did not happen', lost: 'You did not last' };
  const ICON = {
    ship: 'M4 25h32l-5 9H9zM19 4h2v19h-2zM22 6l11 15H22zM18 9v12H7z',
    shield: 'M20 3l14 5v11c0 9-6 15-14 18C12 34 6 28 6 19V8z',
    hands: 'M12 12a5 5 0 1 1 .1 0zM28 12a5 5 0 1 1 .1 0zM3 34V21q0-7 9-7 5 0 8 4 3-4 8-4 9 0 9 7v13h-8V24h-3v10H14V24h-3v10z',
    letter: 'M3 9h34L20 22zM3 12.500l11 8.500L3 32zM37 12.500V32L26 21zM16 23l4 3 4-3 12 11H4z',
    crowd: 'M20 14a5.500 5.500 0 1 1 .1 0zM8 19a4 4 0 1 1 .1 0zM32 19a4 4 0 1 1 .1 0zM11 36V22q0-6 9-6t9 6v14zM2 36V26q0-5 7-5v15zM31 36V21q7 0 7 5v10z',
    tree: 'M17 36l1-10q-4 2-8 0-7-2-5-9 1-4 5-4 0-8 9-9 8-1 10 6 7 1 7 8-1 8-9 8-3 0-5-1l1 11z',
    crown: 'M4 12l8 8 8-14 8 14 8-8-4 18H8zM8 32h24v4H8z',
  };
  const icon = (n, c) => `<svg class="${c}" viewBox="0 0 40 40" fill-rule="evenodd" aria-hidden="true"><path fill-rule="evenodd" d="${ICON[n]}"/></svg>`;

  // Saving can be blocked inside an iframe (itch.io), so fall back to memory.
  let mem = {};
  const load = () => { try { return JSON.parse(localStorage.getItem('mandate') || '{}'); } catch { return mem; } };
  const save = o => { mem = o; try { localStorage.setItem('mandate', JSON.stringify(o)); } catch {} };

  document.getElementById('scene').innerHTML = `<svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice">
    <circle class="sun" cx="860" cy="190" r="110"/>
    <path d="M0 260Q200 170 420 230T820 210T1200 250V500H0Z" fill="#8a5a4c" opacity=".55"/>
    <g fill="#7b4b3a"><path d="M0 330Q300 262 620 282T1200 300V500H0Z"/>
      <path d="M380 292v-34h30v-22h26v22h34v-14h40v14h30v-30h22v30h28v-16h36v16h34v34z"/>
      <path d="M600 262h84v-18h-84zM606 244q0-44 36-52 36 8 36 52z"/><path d="M640 194h4v-16h-4z"/>
      <path d="M716 290V170h4l5-14 5 14h4v120zM340 296V204h22l-11-22-11 22M340 204h22v92z"/></g>
    <path d="M600 262h84v-18h-84zM606 244q0-44 36-52 36 8 36 52z" fill="#e3a83e"/>
    <path d="M0 380Q260 310 560 350T1200 340V500H0Z" fill="#6c6a35"/>
    <g fill="#33452a"><path d="M150 372q-16-70 0-122 16 52 0 122zM184 372q-12-52 0-92 12 40 0 92zM1010 362q-16-72 0-126 16 54 0 126zM1050 362q-11-46 0-84 11 38 0 84z"/></g>
    <path d="M0 450Q320 380 640 420T1200 410V500H0Z" fill="#46532b"/></svg>`;

  let g = null, mode = '', dirSel = null, busy = false;
  const setLook = (side, era) => { side ? root.dataset.side = side : delete root.dataset.side; root.dataset.era = era; };
  const show = html => { app.innerHTML = html; scrollTo(0, 0); };
  const on = (sel, fn) => app.querySelectorAll(sel).forEach(e => e.addEventListener('click', () => fn(e)));

  function title() {
    mode = 'title'; setLook(null, 2);
    const s = load(), found = s.found || [];
    show(`<div class="title"><header><h1>Mandate</h1><p class="years">Palestine, 1917–1948</p>
      <p>One land, three sides and thirty years of impossible choices. Swipe left or right to decide. If any of your four meters runs empty or fills up, your time in power is over.</p></header>
      <div class="sides">${Object.entries(SIDES).map(([k, v]) => {
        const all = Engine.endings(k, SIDES);
        return `<button class="side" data-go="${k}" data-side="${k}"><span class="art">${portrait(v.you)}</span><span class="txt"><h2>${v.name}</h2><strong>${v.role}</strong><p>${v.intro}</p><span class="found">${all.filter(e => found.includes(e.id)).length} of ${all.length} endings found</span></span></button>`;
      }).join('')}</div>
      <div class="row"><button class="btn alt" data-p="people">People</button><button class="btn alt" data-p="endings">Endings</button><button class="btn alt" data-p="about">About and sources</button><button class="btn alt" data-notes aria-pressed="${!s.noNotes}">History notes: ${s.noNotes ? 'off' : 'on'}</button></div></div>`);
    on('[data-go]', e => begin(e.dataset.go));
    on('[data-p]', e => pages[e.dataset.p]());
    on('[data-notes]', () => { const s = load(); s.noNotes = !s.noNotes; save(s); title(); app.querySelector('[data-notes]').focus(); });
  }

  function begin(side) {
    g = Engine.start(side, SIDES, CARDS);
    setLook(side, 1);
    show(`<div class="game"><div class="meters">${SIDES[side].meters.map(([n, i]) => `<div class="meter" role="meter" aria-label="${n}" aria-valuemin="0" aria-valuemax="100"><span class="dot"></span><div class="ico">${icon(i, 'off')}${icon(i, 'on')}</div>${n}<span class="chg"></span></div>`).join('')}</div>
      <div class="when"><b></b><div class="track"><i></i></div><button data-quit>Quit</button></div>
      <div class="say" aria-live="polite"><h2></h2><p></p></div><div class="stage"></div><div class="opts"></div></div>`);
    on('[data-quit]', title);
    meters(); ask();
  }

  const $ = s => app.querySelector(s);
  function meters(old) {
    app.querySelectorAll('.meter').forEach((m, n) => {
      const v = g.stats[n];
      // The icons fill about 80% of their box, so map 0–100 on to that range.
      m.style.setProperty('--cut', (90 - v * .82) + '%');
      m.setAttribute('aria-valuenow', v);
      m.classList.toggle('low', v < 22); m.classList.toggle('high', v > 78);
      const c = m.querySelector('.chg');
      c.classList.remove('show');
      if (old && old[n] !== v) { c.textContent = v > old[n] ? '▲' : '▼'; void c.offsetWidth; c.classList.add('show'); }
    });
  }
  function preview(dir) {
    dirSel = dir;
    const c = Engine.card(g);
    app.querySelectorAll('.dot').forEach((d, n) => { const v = dir && c ? Math.abs(c[dir][1][n]) : 0; d.className = 'dot' + (v > 7 ? ' b' : v ? ' s' : ''); });
    app.querySelectorAll('.opts button').forEach(b => b.classList.toggle('sel', !!dir && b.dataset.d === dir));
  }
  const tilt = (el, x) => {
    el.style.transform = x ? `translateX(${x}px) rotate(${x / 16}deg)` : '';
    const p = el.querySelector('.pick');
    if (p) { p.style.opacity = Math.min(1, Math.abs(x) / 50); if (x) { p.textContent = Engine.card(g)[x < 0 ? 'L' : 'R'][0]; p.style.textAlign = x < 0 ? 'right' : 'left'; } }
  };

  function ask() {
    mode = 'ask'; busy = false;
    const c = Engine.card(g), p = PEOPLE[c.who];
    setLook(g.side, c.y < 1924 ? 1 : c.y < 1933 ? 2 : c.y < 1939 ? 3 : c.y < 1945 ? 4 : 5);
    $('.when b').textContent = c.d;
    $('.track i').style.width = Math.min(100, (c.y - 1917.5) / 30.87 * 100) + '%';
    $('.say').classList.remove('long');
    $('.say h2').textContent = p.n + (p.real ? '' : ' (invented)');
    $('.say p').textContent = c.t;
    $('.stage').innerHTML = `<div class="card in"><div class="disc"></div>${portrait(c.who)}<div class="who"><b>${p.n}</b><span>${p.r}</span></div><div class="pick"></div></div>`;
    $('.opts').innerHTML = `<button data-d="L"></button><button data-d="R"></button>`;
    app.querySelectorAll('.opts button').forEach(b => {
      b.textContent = c[b.dataset.d][0];
      b.onclick = () => decide(b.dataset.d);
      b.onpointerenter = e => e.pointerType === 'mouse' && preview(b.dataset.d);
      b.onpointerleave = () => preview(null);
    });
    preview(null); drag($('.card'), decide);
  }

  function fly(dir, then) {
    if (busy) return; busy = true;
    const el = $('.card'), x = (dir === 'L' ? -1 : 1) * 560;
    el.classList.remove('in'); el.classList.add('back');
    el.style.transform = `translateX(${x}px) rotate(${x / 18}deg)`; el.style.opacity = 0;
    const now = g; setTimeout(() => { if (g === now && $('.game')) then(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 230);
  }
  function decide(dir) {
    fly(dir, () => {
      const c = Engine.card(g), old = [...g.stats];
      Engine.choose(g, dir, SIDES);
      preview(null); meters(old);
      load().noNotes ? next() : note(c);
    });
  }
  function note(c) {
    mode = 'note'; busy = false;
    $('.say').classList.add('long');
    $('.say h2').textContent = 'What really happened';
    $('.say p').textContent = c.h;
    $('.stage').innerHTML = `<div class="card note in"><div class="disc"></div><div class="yr">${Math.floor(c.y)}</div><p>You chose: ${g.log[g.log.length - 1].label}</p></div>`;
    $('.opts').innerHTML = '<button class="go">Continue</button>';
    $('.go').onclick = () => fly('R', next);
    drag($('.card'), d => fly(d, next));
  }
  const next = () => g.ending ? finish() : ask();

  function drag(el, done) {
    let x0 = null, x = 0;
    el.onpointerdown = e => { if (busy) return; x0 = e.clientX; x = 0; el.setPointerCapture(e.pointerId); el.classList.remove('back', 'in'); };
    el.onpointermove = e => { if (x0 === null) return; x = e.clientX - x0; tilt(el, x); if (mode === 'ask') preview(Math.abs(x) > 20 ? (x < 0 ? 'L' : 'R') : null); };
    el.onpointerup = () => { if (x0 === null) return; x0 = null; if (Math.abs(x) > 85) done(x < 0 ? 'L' : 'R'); else { el.classList.add('back'); tilt(el, 0); preview(null); } };
    el.onpointercancel = () => { x0 = null; el.classList.add('back'); tilt(el, 0); preview(null); };
  }

  addEventListener('keydown', e => {
    if (e.key === 'Escape' && mode === 'page') return title();
    const d = { ArrowLeft: 'L', a: 'L', ArrowRight: 'R', d: 'R' }[e.key];
    if (!d || busy || e.repeat || !(mode === 'ask' || mode === 'note')) return;
    e.preventDefault();
    if (mode === 'note') return fly(d, next);
    // First press previews, second press confirms.
    if (dirSel === d) decide(d);
    else { preview(d); const el = $('.card'); el.classList.remove('in'); el.classList.add('back'); tilt(el, d === 'L' ? -55 : 55); }
  });

  function finish() {
    mode = 'page';
    const e = g.ending, s = load(), last = g.log[g.log.length - 1];
    s.found = [...new Set([...(s.found || []), e.id])]; save(s);
    const side = g.side, m = e.kind === 'lost' && `${SIDES[side].meters[e.meter][0]} ${e.hi ? 'filled up' : 'ran out'} in ${last.d}.`;
    show(`<div class="page"><div class="top"><h1 tabindex="-1">${e.title}</h1><p>${KIND[e.kind]}. ${m || 'You reached the end of the Mandate.'}</p></div><div class="in"><p class="big">${e.t}</p>
      ${e.real ? `<p class="real"><b>${e.kind === 'history' ? 'Afterwards' : 'In reality'}:</b> ${e.real}</p>` : ''}
      <div class="row"><button class="btn" data-a>Play again</button><button class="btn alt" data-b>Choose another side</button><button class="btn alt" data-c>Endings</button></div>
      <h2>Your record</h2><ol class="log">${g.log.map(l => `<li><b>${l.d}: ${l.label}</b><span>${l.h}</span></li>`).join('')}</ol></div></div>`);
    $('h1').focus({ preventScroll: true });
    on('[data-a]', () => begin(side)); on('[data-b]', title); on('[data-c]', pages.endings);
  }

  function page(h, sub, body) {
    mode = 'page'; setLook(null, 2);
    show(`<div class="page"><div class="top"><h1 tabindex="-1">${h}</h1><p>${sub}</p></div><div class="in">${body}<div class="row"><button class="btn" data-b>Back to start</button></div></div></div>`);
    $('h1').focus({ preventScroll: true });
    on('[data-b]', title);
  }
  const GROUPS = [['Zionist movement', 'jewish', 'bengurion', 'rivka'], ['Arab leaders and villagers', 'arab', 'musakazim', 'abusalim'], ['British officials and officers', 'british', 'allenby', 'pym']];
  const pages = {
    people() {
      const ids = Object.keys(PEOPLE);
      page('People', 'Most of these people were real. Their lines in the game are written for it, and are not quotations.', GROUPS.map(([h, side, a, b]) =>
        `<h2>${h}</h2><div class="people" data-side="${side}">${ids.slice(ids.indexOf(a), ids.indexOf(b) + 1).map(id => { const p = PEOPLE[id]; return `<article><div class="pic">${portrait(id)}</div><div><h3>${p.n}</h3><p class="r">${p.r}${p.real ? '' : '. Invented'}</p><p>${p.bio}</p></div></article>`; }).join('')}</div>`).join(''));
    },
    endings() {
      const found = load().found || [];
      page('Endings', 'Each side has the ending that history took, some that it did not, and eight ways to fall early.', Object.keys(SIDES).map(k =>
        `<h2>${SIDES[k].name}</h2><ul class="ends">${Engine.endings(k, SIDES).map(e => found.includes(e.id) ? `<li>${e.title}<small>${{ history: 'What really happened', whatif: 'What if?', lost: 'Fell early' }[e.kind]}</small></li>` : `<li class="no">Not found yet<small>${{ history: 'What really happened', whatif: 'What if?', lost: 'Falls early' }[e.kind]}</small></li>`).join('')}</ul>`).join(''));
    },
    about() {
      page('About and sources', 'A class project on the years before Israel\'s declaration of independence.', `
        <h2>How to play</h2><p>Drag the card left or right, press a button, or use the arrow keys (once to preview, again to confirm). A dot above a meter shows that a choice will change it, and a larger dot means a larger change. It does not say which way.</p>
        <h2>What is real</h2><p>The dates and events are real, and the "What really happened" notes describe them. The conversations are invented, and so are the characters marked as invented. The meters turn complicated lives into four numbers, which is a game's shortcut and not a historical claim.</p>
        <p>Your choices can lead to things that never happened. Those endings are labelled "What if?".</p>
        <h2>Where people disagree</h2><p>Israelis and Palestinians often remember these years differently: what one calls the War of Independence, the other calls the Nakba. Historians also disagree, for example about why Palestinians left in 1948 and about what each side could have accepted. The notes point out some of these debates.</p>
        <h2>Further reading</h2><ul class="plain"><li>Tom Segev, <i>One Palestine, Complete</i></li><li>Rashid Khalidi, <i>The Iron Cage</i></li><li>Benny Morris, <i>1948: A History of the First Arab-Israeli War</i></li><li>Walid Khalidi (ed.), <i>All That Remains</i></li><li>Anita Shapira, <i>Ben-Gurion: Father of Modern Israel</i></li><li>Primary sources: the Balfour Declaration (1917), the Peel Commission report (1937), the 1939 White Paper, UN Resolution 181 (1947) and Israel's Declaration of Independence (1948)</li></ul>`);
    },
  };
  title();
})();
