// Familia Ríos: interactive storyboard for the Apple TV family tile concept.
// Arrow keys + Enter (or mouse hover + click) drive the TV like a remote.
// ?s=N opens step N. ?shot renders a still 1920x1080 frame for slides (no rail, final states).

(function () {
  const params = new URLSearchParams(location.search);
  const SHOT = params.has('shot');
  if (SHOT) document.body.classList.add('shot');

  // The art is deterministic, so draw each scene once and reuse the markup.
  const memo = fn => { let v; return () => (v === undefined ? (v = fn()) : v); };
  stadiumArt = memo(stadiumArt); pitchArt = memo(pitchArt); monserrateArt = memo(monserrateArt);
  ajiacoArt = memo(ajiacoArt); penolArt = memo(penolArt); posterBarrio = memo(posterBarrio);
  posterAbuelos = memo(posterAbuelos); posterCumbia = memo(posterCumbia); homesArt = memo(homesArt);

  const STEPS = [
    { scene: 'join', focus: 'join', title: 'Join the family plan',
      what: 'Lea’s mom sets up an Apple TV family plan for Familia Ríos and invites her. One plan covers Lea and Jo in Seattle and her family in Colombia, on whatever screens they already own.',
      why: 'Lea’s family isn’t on social media, so the shared space lives inside an app they already use to watch TV, not a new network to join. The invite says up front that nothing is shared until Lea picks it, which matters to someone guarding her privacy.',
      tags: [['Barrier', 'family not on social media'], ['Incentives', 'a discount to join, no reward per share'], ['Incentives', 'lower cost of participating'], ['SDT', 'autonomy']] },
    { scene: 'home', focus: 'photo1', shotFocus: 'photo1-❤️', title: 'The Family tile',
      what: 'Lea gets home before kickoff. The Family row sits on the Apple TV home screen: Mamá’s photo from Monserrate, Papá’s voice note, a show Valentina recommends. Tonight’s watch party is at the top.',
      why: 'Her family can see specific things she chose to share and ask about those, instead of “what have you been up to?” Reactions replace comment threads, since typing with a remote is slow and threads are where pestering starts. Linked families, like Tío Andrés’s, show smaller and lower, so immediate family comes first.',
      tags: [['Goal setting', 'specific goals (direction)'], ['Barrier', 'pestering and boundaries']] },
    { scene: 'party', focus: 'later', title: 'Watch party',
      what: 'Mamá, Papá and Tío Andrés are watching live in Bogotá at 9:00 PM. For Lea it’s 6:00 PM. She can watch live with them, or record it to watch with Jo after dinner.',
      why: 'Knowing family is watching is a reason to watch live, but the time difference doesn’t always allow it. So watching later is a full option: the score stays hidden and reactions are saved to the minute. Only people who join a party are listed.',
      tags: [['Barrier', 'time and distance'], ['SDT', 'relatedness'], ['Goal setting', 'public commitment']] },
    { scene: 'later', focus: 'play', title: 'No spoilers',
      what: 'After dinner, the Family row hides the final score and holds Papá’s voice note about the match until Lea has watched. At the end of the row, the app offers to share a show she finished.',
      why: 'The offer comes at a natural moment and asks once. There are no streaks or “you haven’t shared in a while” reminders, which would turn family into a chore. Saying no costs nothing.',
      tags: [['SDT', 'autonomy'], ['Nudge', 'an offer, not a streak']] },
    { scene: 'watch', focus: 'w-🎉', title: 'Watching together, later',
      what: 'Lea and Jo start the recording. When Colombia scores at 63’, her family’s live reactions pop up at that exact moment. Reactions further ahead stay hidden.',
      why: 'The family watched three hours earlier and is asleep by now, but the shared moment still lands. Reactions are pinned to the match clock rather than to a stream, so this works with any channel or recording.',
      tags: [['SDT', 'relatedness'], ['Barrier', 'time and distance']] },
    { scene: 'full', focus: 'vn', title: 'Talk about it',
      what: 'Full time, 1–1. The screen shows local time: 12:25 AM in Colombia. Valentina is the only one with an iPhone, so she is the only one with a FaceTime button. Calling her at midnight gets a gentle check first.',
      why: 'The match gives the call a topic. “Did you see that goal?” is easier than an open-ended check-in, which is what makes calling feel awkward for Lea. Showing local time keeps her from calling someone at midnight.',
      tags: [['Goal setting', 'specific goals (direction)'], ['Barrier', 'awkward calls']] },
    { scene: 'voice', focus: 'send', title: 'Float a topic',
      what: 'Lea says “Siri, leave a voice note for the family” and mentions the December trip she and Jo talked about during the match. She can choose who hears it: Familia Ríos, the linked family too, or just Valentina.',
      why: 'A voice note lets her bring up something she wants to be asked about, on her terms. Talking takes less effort than typing for everyone involved. It is hands-free on the newest Apple TV; on other screens you hold the remote’s mic button.',
      tags: [['Barrier', 'pestering and boundaries'], ['Goal setting', 'self-set goals'], ['Incentives', 'lower cost of participating']] },
    { scene: 'mama', focus: 'pplay', title: 'Next morning in Bogotá',
      what: 'Mamá opens the Apple TV app on her Android phone. She hears Lea’s note, sees that Lea cheered for Colombia’s goal, and finds the show Lea chose to share.',
      why: 'Mamá now has specific things to ask about: the trip, the goal, the show. That is the proximal outcome, sharing with family, building toward the distal one, staying connected. There is no call button, because FaceTime calls can’t be started from Android.',
      tags: [['Proximal', 'sharing with family'], ['Distal', 'staying connected']] },
    { scene: 'goals', focus: 'g-rsvp', title: 'A goal for December',
      what: 'Three weeks later, the trip Lea brought up is a family goal: Diciembre en Bogotá, 12 days out. Smaller steps lead up to it, like Saturday’s watch party and the ajiaco night Mamá added. Next to it are the nudges Lea picked from the family plan, and she can switch any of them off.',
      why: '“Stay in touch more” is a do-your-best goal, so nobody can tell whether it’s working. A specific goal with near-term steps gives Lea something to aim at and gives her family specific things to ask about. Lea set the goal and picked each nudge, so a reminder is her own plan coming back to her, not the app pushing. Progress shows what happened, never what was missed: skipping a Sunday resets nothing, and there are no streaks or family leaderboards.',
      map: [
        ['The trip', 'a specific goal Lea set herself, with a date (specificity, self-set goal)'],
        ['Steps on the way', 'near-term goals that build toward December. Mamá can add one too (proximal and distal goals)'],
        ['Match-day invites', 'a specific near-term goal that becomes public when you join (public commitment)'],
        ['Sunday voice note', 'small and easy to keep, so Lea believes she can do it (self-efficacy)'],
        ['Monthly recap', 'shows progress without a score (summary feedback)'],
        ['On / Off', 'every nudge is Lea’s choice, which keeps reminders from feeling controlling (SDT autonomy)'],
      ],
      tags: [['Goal setting', 'specific, self-set goal'], ['Goal setting', 'proximal steps'], ['Goal setting', 'feedback, no streaks'], ['SDT', 'autonomy']] },
  ];

  const S = {
    recording: false, party: 'later', partyChosen: false, quiet: false, shared: false,
    leaReact: null, audience: 'family', mamaReact: null, modal: null, ptoast: null,
    goalRsvp: false, skipWeek: false, nudges: { match: true, sunday: true, recap: true, days: false },
    reacts: { photo1: { '❤️': 2, '🙏': 1 }, photo2: { '❤️': 3 } },
    picked: { photo1: null, photo2: null },
  };

  let cur = Math.min(Math.max(parseInt(params.get('s') || '1', 10) || 1, 1), STEPS.length) - 1;
  if (SHOT) Object.assign(S, { recording: true, leaReact: '🎉', shared: cur === 7 });

  const tv = document.getElementById('tv');
  const wrap = document.getElementById('tvWrap');
  const rail = document.getElementById('rail');
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const every = (fn, ms) => timers.push(setInterval(fn, ms));
  const clearTimers = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; };

  // ---------- render ----------
  function render(enter, focusId) {
    clearTimers();
    const step = STEPS[cur];
    const anim = enter && !SHOT;
    tv.innerHTML = SCENES[step.scene](S, anim);
    wrap.classList.toggle('phone-cut', step.scene === 'mama');
    const want = focusId || (SHOT && step.shotFocus) || step.focus;
    setFocus(byId(want) || focusables()[0]);
    if (anim && ENTER[step.scene]) ENTER[step.scene]();
    if (!SHOT) renderRail();
  }
  function go(i, focusId) {
    if (i < 0 || i >= STEPS.length) return;
    cur = i; S.modal = null; S.ptoast = null;
    if (!SHOT) history.replaceState(null, '', '?s=' + (i + 1));
    render(true, focusId);
  }
  const idx = scene => STEPS.findIndex(s => s.scene === scene);

  // ---------- focus engine (spatial navigation, like a TV remote) ----------
  function focusables() { return [...tv.querySelectorAll('[data-focus]')].filter(el => el.getClientRects().length); }
  // Search hidden targets too: focusing an emoji inside a closed reaction tray opens it (via :has).
  function byId(id) { return id ? [...tv.querySelectorAll('[data-focus]')].find(el => el.dataset.id === id) : null; }
  function setFocus(el) {
    tv.querySelectorAll('.focused').forEach(e => e.classList.remove('focused'));
    if (el) el.classList.add('focused');
  }
  function move(dir) {
    let list = focusables();
    const cur = tv.querySelector('.focused');
    if (!cur) { setFocus(list[0]); return; }
    // Reaction trays act like a small menu on a photo: Down opens it, Left/Right moves within it,
    // Up goes back to the photo. Everywhere else, tray emoji are skipped.
    const inTray = cur.closest('.tray');
    if (inTray) {
      if (dir === 'up') { setFocus(inTray.closest('.card')); return; }
      if (dir === 'left' || dir === 'right') list = [...inTray.querySelectorAll('[data-focus]')];
      else list = list.filter(el => !el.closest('.tray'));
    } else {
      const tray = cur.querySelector(':scope > .tray');
      if (tray && dir === 'down') { setFocus(tray.querySelector('[data-focus]')); return; }
      list = list.filter(el => !el.closest('.tray'));
    }
    const a = cur.getBoundingClientRect();
    const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best = null, bestScore = Infinity;
    for (const el of list) {
      if (el === cur || el.contains(cur)) continue;
      const b = el.getBoundingClientRect();
      const dx = b.left + b.width / 2 - ax, dy = b.top + b.height / 2 - ay;
      let primary, ortho;
      if (dir === 'left') { if (dx > -4) continue; primary = -dx; ortho = Math.abs(dy); }
      if (dir === 'right') { if (dx < 4) continue; primary = dx; ortho = Math.abs(dy); }
      if (dir === 'up') { if (dy > -4) continue; primary = -dy; ortho = Math.abs(dx); }
      if (dir === 'down') { if (dy < 4) continue; primary = dy; ortho = Math.abs(dx); }
      // Left/Right only reach targets roughly level with the focus (a cone), so a sideways press
      // never drops into another row. Up/Down keep the open search: shelves sit below offset buttons.
      if ((dir === 'left' || dir === 'right') && ortho > primary * 2.5) continue;
      const score = primary + ortho * 2.2;
      if (score < bestScore) { bestScore = score; best = el; }
    }
    if (best) setFocus(best);
  }

  // ---------- actions ----------
  function toast(text) {
    tv.querySelectorAll('.toast').forEach(t => t.remove());
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = text;
    tv.appendChild(t);
    setTimeout(() => t.remove(), 2900);
  }
  function rerender(focusId) { render(false, focusId); }
  function activate(el) {
    if (!el) return;
    const [verb, a, b] = el.dataset.act.split(/:(.*)/s)[0] === 'toast' ? ['toast', el.dataset.act.slice(6)] : el.dataset.act.split(':');
    const id = el.dataset.id;
    switch (verb) {
      case 'go':
        if (a === 'watch') S.quiet = false;
        go(idx(a)); break;
      case 'toast': toast(a); break;
      case 'record':
        S.recording = !S.recording; rerender(id);
        toast(S.recording ? 'Recording USA vs Colombia to your Library.' : 'Recording canceled.'); break;
      case 'react': {
        const prev = S.picked[a];
        if (prev) S.reacts[a][prev] = Math.max(0, (S.reacts[a][prev] || 1) - 1);
        if (prev === b) { S.picked[a] = null; } else { S.picked[a] = b; S.reacts[a][b] = (S.reacts[a][b] || 0) + 1; }
        rerender(id);
        if (S.picked[a]) toast(`You reacted ${b}. ${a === 'photo1' ? 'Mamá' : 'Abuela'} will see it.`);
        break;
      }
      case 'party':
        S.party = a; S.partyChosen = true; rerender(id);
        later(() => go(a === 'live' ? idx('watch') : idx('later')), 450); break;
      case 'quiet': S.quiet = true; go(idx('watch')); break;
      case 'share':
        S.shared = !S.shared; rerender(id);
        toast(S.shared ? 'Shared Mi Barrio with Familia Ríos. Nothing else you watch is shared.' : 'Mi Barrio is private again.'); break;
      case 'leareact':
        S.leaReact = S.leaReact === a ? null : a; rerender(id); break;
      case 'facetime': S.modal = 'facetime'; rerender('m-vn'); break;
      case 'callanyway': S.modal = null; rerender('ft'); toast('Calling Valentina on FaceTime… (demo)'); break;
      case 'closemodal': S.modal = null; rerender('ft'); break;
      case 'sendreact': toast(`Sent ${a} to the watch party.`); break;
      case 'send': go(idx('mama')); break;
      case 'redo': render(true, 'send'); break;
      case 'audience':
        S.audience = { family: 'both', both: 'vale', vale: 'family' }[S.audience]; rerender(id); break;
      case 'pplay': playWave(); break;
      case 'mamareact':
        S.mamaReact = S.mamaReact === a ? null : a;
        S.ptoast = S.mamaReact ? `Lea will see your ${a}` : null; rerender(id);
        later(() => { S.ptoast = null; const p = tv.querySelector('.ptoast'); if (p) p.remove(); }, 2800); break;
      case 'ptoast':
        S.ptoast = a; rerender(id);
        later(() => { S.ptoast = null; const p = tv.querySelector('.ptoast'); if (p) p.remove(); }, 2800); break;
      case 'rsvp':
        S.goalRsvp = !S.goalRsvp; rerender(id);
        toast(S.goalRsvp ? 'You and Jo are in for Saturday. Familia Ríos can see you’re watching.' : 'You left Saturday’s watch party.'); break;
      case 'skipweek':
        S.skipWeek = !S.skipWeek; rerender(id);
        toast(S.skipWeek ? 'This Sunday is skipped. Nothing resets.' : 'This Sunday is back on.'); break;
      case 'nudge': {
        S.nudges[a] = !S.nudges[a]; rerender(id);
        const name = { match: 'Match-day invites', sunday: 'Sunday voice note', recap: 'Monthly family recap', days: 'Big days' }[a];
        toast(`${name} ${S.nudges[a] ? 'on' : 'off'}. ${S.nudges[a] ? 'You can turn it off anytime.' : 'The family isn’t told.'}`); break;
      }
    }
  }

  // ---------- scene entrance animations (interactive mode only) ----------
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const fmtH = s => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const ENTER = {
    watch() {
      const TOTAL = 7080, OFFSET = 17 * 60; // 1:58:00 recording; 2nd half runs 17 min behind the match clock
      let clock = 62 * 60 + 58;
      const tick = () => {
        clock++;
        const $ = id => document.getElementById(id);
        if (!$('clk')) return;
        $('clk').textContent = fmt(clock);
        const el = clock + OFFSET, p = el / TOTAL;
        $('t-el').textContent = fmtH(el);
        $('fill').style.width = p * 100 + '%'; $('knob').style.left = p * 100 + '%';
        if (clock === 63 * 60 + 4) {
          $('sc').textContent = '0 – 1'; $('bug').classList.add('goal'); $('goal').classList.add('show');
          if (!S.quiet) {
            const mk = document.createElement('span');
            mk.className = 'mk'; mk.style.left = p * 100 + '%'; mk.textContent = '🎉⚽🙌';
            tv.querySelector('.track').appendChild(mk);
            [...tv.querySelectorAll('#bubbles .note')].forEach((b, i) => later(() => b.classList.add('in'), 500 + i * 650));
          }
        }
      };
      // Fast-forward through the goal, then settle to real time.
      const loop = () => { tick(); later(loop, clock < 63 * 60 + 12 ? 330 : 1000); };
      later(loop, 700);
    },
    voice() {
      const ws = [...tv.querySelectorAll('#tx .w')];
      ws.forEach((w, i) => later(() => w.classList.add('in'), 700 + i * 150));
    },
  };
  function playWave() {
    const box = document.getElementById('pwave');
    if (!box) return;
    let p = 0;
    clearTimers();
    every(() => {
      p = Math.min(1, p + 0.25 / 9);
      const b = document.getElementById('pwave');
      if (b) b.innerHTML = wave(34, 31, 40, '#ffffff', p);
    }, 250);
  }

  // ---------- story rail ----------
  function renderRail() {
    const st = STEPS[cur];
    const notes = [];
    if (st.scene === 'home') notes.push('On a photo, press ↓ (or hover) to react. Enter on a photo sends ❤️.');
    if (st.scene === 'party' && S.partyChosen) notes.push(`You chose to watch ${S.party === 'live' ? 'live' : 'later with Jo'}.`);
    if (st.scene === 'later') notes.push(S.shared ? 'You shared Mi Barrio. Mamá will see it in step 8.' : 'Try sharing Mi Barrio, or don’t. If you skip it, Mamá never sees it.');
    if (st.scene === 'watch' && S.leaReact) notes.push(`Your ${S.leaReact} goes to the family and shows up on Mamá’s phone in step 8.`);
    if (st.scene === 'voice') notes.push('Try “Choose who hears it” to include the linked family or just Valentina.');
    if (st.scene === 'mama' && !S.shared) notes.push('You didn’t share Mi Barrio in step 4, so it isn’t here.');
    if (st.scene === 'goals') notes.push('Try switching a nudge off, joining Saturday’s watch party, or skipping a Sunday.');
    rail.innerHTML = `
      <div class="eyebrow">Design sprint 3 · Client: Apple</div>
      <h1>Familia Ríos: a family tile for Apple TV</h1>
      <p class="lede">Lea moved to the US from Colombia. Her family isn’t on social media, and calling them all the time feels awkward. Follow one evening: the US women’s team plays Colombia in Bogotá.</p>
      <ol class="steps">${STEPS.map((s, i) => `<li><button data-step="${i}" class="${i === cur ? 'on' : ''}"><span class="n">${i + 1}</span>${s.title}</button></li>`).join('')}</ol>
      <div class="now">
        <h2>${cur + 1}. ${st.title}</h2>
        <h3>What happens</h3><p>${st.what}</p>
        <h3>Why it’s designed this way</h3><p>${st.why}</p>
        ${st.map ? `<h3>Where goal setting shows up</h3><ul class="map">${st.map.map(([k, v]) => `<li><b>${k}:</b> ${v}</li>`).join('')}</ul>` : ''}
        <div class="tags">${st.tags.map(([k, v]) => `<span><b>${k}:</b> ${v}</span>`).join('')}</div>
        ${notes.map(n => `<div class="state-note">${n}</div>`).join('')}
      </div>
      <p class="credit">A design sprint concept, not tested with users; the causal pathway is a hypothesis. Concept by Bill and his sprint group. Prototype built with Claude Code (Anthropic), which wrote the code and drew the illustrations. Persona and scenario supplied by the course. Method: the Behavior Change Design Sprint guide by Lucas Colusso, Gary Hsieh and Donghoon Shin. Not affiliated with or endorsed by Apple. All people, shows and messages are fictional, and the price is aspirational.</p>`;
    rail.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => go(+b.dataset.step)));
    document.getElementById('prev').disabled = cur === 0;
    document.getElementById('next').disabled = cur === STEPS.length - 1;
    document.getElementById('dots').innerHTML = STEPS.map((s, i) => `<button aria-label="Step ${i + 1}: ${s.title}" class="${i === cur ? 'on' : ''}" data-dot="${i}"></button>`).join('');
    document.querySelectorAll('[data-dot]').forEach(b => b.addEventListener('click', () => go(+b.dataset.dot)));
  }

  // ---------- input ----------
  if (!SHOT) {
    window.addEventListener('keydown', e => {
      const inChrome = e.target.closest && e.target.closest('.rail, .controls');
      const k = e.key;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(k)) {
        e.preventDefault(); move(k.slice(5).toLowerCase());
      } else if ((k === 'Enter' || k === ' ') && !inChrome) {
        e.preventDefault(); activate(tv.querySelector('.focused'));
      } else if (k === 'Escape' || (k === 'Backspace' && !inChrome)) {
        e.preventDefault();
        if (S.modal) { S.modal = null; rerender('ft'); } else go(cur - 1);
      }
    });
    tv.addEventListener('mouseover', e => {
      const el = e.target.closest('[data-focus]');
      if (el && !el.classList.contains('focused')) setFocus(el);
    });
    tv.addEventListener('click', e => {
      const el = e.target.closest('[data-focus]');
      if (el) { e.stopPropagation(); setFocus(el); activate(el); }
    });
    document.getElementById('prev').addEventListener('click', () => go(cur - 1));
    document.getElementById('next').addEventListener('click', () => go(cur + 1));
    const fit = () => {
      const w = wrap.clientWidth;
      tv.style.transform = `scale(${w / 1920})`;
    };
    new ResizeObserver(fit).observe(wrap);
    fit();
  }

  render(true);
})();
