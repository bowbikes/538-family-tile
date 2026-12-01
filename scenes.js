// Scene markup for the 1920x1080 tvOS-style stage.
// Focusable elements carry data-focus, a stable data-id, and data-act (what Enter/click does).

const TAG = '<div class="concept-tag">Concept prototype · not affiliated with Apple · people and shows are fictional</div>';
const F = (id, act) => `data-focus data-id="${id}" data-act="${act}" role="button"`;

function sidebar(on) {
  const item = (k, ic) => `<span class="sb-i ${k === on ? 'on' : ''}">${icon(ic, 32)}${k === 'family' && on !== 'family' ? '<i class="dot"></i>' : ''}</span>`;
  return `<div class="sidebar glass"><span class="sb-av">${face('lea', 64)}</span>${item('search', 'search')}${item('home', 'home')}${item('tv', 'tvapp')}${item('sports', 'sports')}${item('family', 'family')}${item('library', 'library')}</div>`;
}
function vthumb(who, seed) {
  return `<div class="vthumb">${face(who, 104)}<div class="wv">${wave(26, seed, 64, 'rgba(255,255,255,.9)')}<div class="dur">${icon('play', 18)} 0:14</div></div></div>`;
}
function sportThumb(mid) {
  return `<div class="sport"><div class="tm">${crest('us', 84)}USA</div><div class="mid">${mid}</div><div class="tm">${crest('co', 84)}COL</div></div>`;
}
function reactionsLabel(counts) {
  const parts = Object.entries(counts).filter(([, n]) => n > 0).map(([e, n]) => `${e} ${n}`);
  return parts.length ? `<div class="gbadge">${parts.join('&nbsp;&nbsp;')}</div>` : '';
}
function tray(target, picked) {
  return `<div class="tray glass">${['❤️', '😂', '😮', '🙏', '🎉'].map(e => `<span class="emo ${picked === e ? 'picked' : ''}" ${F(`${target}-${e}`, `react:${target}:${e}`)}>${e}</span>`).join('')}</div>`;
}
function times(S) {
  return S.party === 'live' ? { there: '10:55 PM' } : { there: '12:25 AM' };
}
const chev = icon('chevron', 28).replace('class="ic"', 'class="ic chev"');
const famHead = (sub) => `<div class="row-h"><span class="ic fam">${ICON.family}</span>Familia Ríos ${chev}<span class="sub">${sub}</span></div>`;

const SCENES = {
  // 1. Mamá's invite to the family plan (tvOS onboarding layout)
  join(S) {
    const pm = (k, n, w) => `<div class="pm">${face(k, 96)}${n}<span class="w">${w}</span></div>`;
    return `<div class="join-bg"></div>
    <div class="join">
      <div class="app-icon">${icon('family', 76)}</div>
      <div class="title-l">Familia Ríos</div>
      <div class="desc">Mamá invited you to her Apple TV family plan.</div>
      <div class="fam-groups">
        <div class="fam-group"><span class="gl">Seattle</span><div class="gp">${pm('lea', 'Lea', 'You')}${pm('jo', 'Jo', 'Apple TV')}</div></div>
        <div class="fam-group"><span class="gl">Colombia</span><div class="gp">${pm('mama', 'Mamá', 'Smart TV')}${pm('papa', 'Papá', 'Android')}${pm('abuela', 'Abuela', 'Smart TV')}${pm('vale', 'Valentina', 'iPhone')}</div></div>
      </div>
      <div class="features">
        <div class="feat">${icon('tvapp', 44)}<b>One plan, any screen</b><span>Smart TVs, Android phones and streaming boxes. $9.99 a month for six people, in any country.</span></div>
        <div class="feat">${icon('lock', 44)}<b>You choose what’s shared</b><span>Photos you add, titles you pick, watch parties you join. Nothing else.</span></div>
        <div class="feat">${icon('people', 44)}<b>Watch together, apart</b><span>Watch parties with reactions, live or saved for later.</span></div>
      </div>
      <div class="row-btns"><span class="btn" ${F('join', 'go:home')}>Join Familia Ríos</span><span class="btn" ${F('notnow', 'toast:The invite stays in Family in the sidebar.')}>Not Now</span></div>
    </div>${TAG}`;
  },

  // 2. Home with the Family shelf, before kickoff
  home(S) {
    return `<div class="hero"><div class="art">${stadiumArt()}</div><div class="shade"></div></div>
    ${sidebar('home')}
    <div class="hero-text">
      <div class="provider">${icon('family', 30)} Familia Ríos · Watch Party</div>
      <div class="title-xl">USA vs Colombia</div>
      <div class="meta"><span class="live dim">TONIGHT</span> 6:00 PM here · 9:00 PM in Bogotá <span class="sep">·</span> Soccer <span class="box">HD</span><span class="box">CC</span></div>
      <div class="social">${stack(['mama', 'papa', 'andres'], 56)} Mamá, Papá and Tío Andrés are watching live</div>
      <div class="row-btns" style="margin-top:6px"><span class="btn" ${F('seeparty', 'go:party')}>${icon('people', 28)} Watch Party</span><span class="btn ${S.recording ? 'on' : ''}" ${F('record', 'record')}>${icon(S.recording ? 'rec' : 'plus', 26)} ${S.recording ? 'Recording' : 'Record'}</span></div>
    </div>
    <div class="pager"><i class="on"></i><i></i><i></i><i></i><i></i></div>
    <div class="row" style="top:606px">
      ${famHead('Shared with you')}
      <div class="cards">
        <div class="card" ${F('photo1', 'react:photo1:❤️')}>
          <div class="thumb">${monserrateArt()}${reactionsLabel(S.reacts.photo1)}</div>
          ${tray('photo1', S.picked.photo1)}
          <div class="lk"><div class="t">Monserrate this morning</div><div class="s">${face('mama', 30)} Mamá · 2 hr ago</div></div>
        </div>
        <div class="card" ${F('papavn', 'toast:Playing Papá’s voice note: “Who’s ready for the match?”')}>
          <div class="thumb">${vthumb('papa', 4)}</div>
          <div class="lk"><div class="t">“Who’s ready for the match?”</div><div class="s">${face('papa', 30)} Papá · Voice note</div></div>
        </div>
        <div class="card" ${F('rec1', 'toast:La Casa de los Abuelos added to Up Next.')}>
          <div class="thumb">${posterAbuelos()}<div class="gbadge">${face('vale', 28)} Recommends</div></div>
          <div class="lk"><div class="t">La Casa de los Abuelos</div><div class="s">${face('vale', 30)} Valentina · Series</div></div>
        </div>
        <div class="card" ${F('photo2', 'react:photo2:❤️')}>
          <div class="thumb">${ajiacoArt()}${reactionsLabel(S.reacts.photo2)}</div>
          ${tray('photo2', S.picked.photo2)}
          <div class="lk"><div class="t">Sunday ajiaco</div><div class="s">${face('abuela', 30)} Abuela · Yesterday</div></div>
        </div>
        <div class="card">
          <div class="thumb">${posterCumbia()}<div class="gbadge">${face('mama', 28)} Recommends</div></div>
          <div class="lk"><div class="t">Cumbia Nights</div><div class="s">${face('mama', 30)} Mamá · Concert film</div></div>
        </div>
      </div>
    </div>
    <div class="row" style="top:1000px">
      <div class="row-h small">${icon('link', 26)}&nbsp;Linked family · Familia Medina ${chev}</div>
      <div class="cards" style="gap:40px;margin-top:16px">
        <div class="card sm"><div class="thumb">${penolArt()}</div></div>
        <div class="card sm"><div class="thumb">${posterBarrio()}</div></div>
      </div>
    </div>${TAG}`;
  },

  // 3. Watch party product page: live or later
  party(S) {
    const pp = (k, name, w, live, linked) => `<div class="pp">${face(k, 130)}<span class="n">${name}</span><span class="w ${live ? 'live-w' : ''}">${w}</span>${linked ? `<span class="lk-tag">${icon('link', 15)} Familia Medina</span>` : ''}</div>`;
    const me = S.partyChosen ? pp('lea', 'You and Jo', S.party === 'live' ? 'Live · Seattle' : 'Later · Seattle', S.party === 'live') : '';
    return `<div style="position:absolute;inset:0">${stadiumArt()}</div>
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.92) 0%,rgba(0,0,0,.7) 45%,rgba(0,0,0,.25) 100%),linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,.9) 100%)"></div>
    <div class="abs" style="left:190px;top:110px;width:1200px;display:grid;gap:22px">
      <div class="provider">${icon('family', 30)} Familia Ríos · Watch Party</div>
      <div class="title-xl">${crest('us', 84)} USA vs Colombia ${crest('co', 84)}</div>
      <div class="meta">Today <span class="sep">·</span> 6:00 PM here, 9:00 PM in Bogotá <span class="sep">·</span> Soccer <span class="sep">·</span> International friendly <span class="box">HD</span><span class="box">CC</span></div>
      <div class="desc" style="max-width:1050px">The US women’s team plays Colombia at Estadio El Campín in Bogotá. Join Familia Ríos to watch together, live or later.</div>
      <div class="row-btns" style="margin-top:10px">
        <span class="btn" ${F('live', 'party:live')}><span class="live" style="height:30px;font-size:17px">LIVE</span> Watch Live with Family</span>
        <span class="btn" ${F('later', 'party:later')}>${icon('eyeOff', 28)} Watch Later with Jo</span>
      </div>
      <div style="font-size:23px;color:var(--label-2);font-weight:500">Later records the match, hides the score everywhere, and saves reactions to the minute they happened.</div>
    </div>
    <div class="row" style="top:700px">
      <div class="row-h" style="font-size:32px">Watching ${chev}<span class="sub">Only people who join appear here</span></div>
      <div class="people-row">
        ${pp('mama', 'Mamá', 'Live · Bogotá', true)}${pp('papa', 'Papá', 'Live · Bogotá', true)}${pp('andres', 'Tío Andrés', 'Live · Bogotá', true, true)}${pp('vale', 'Valentina', 'Later · Medellín')}${me}
      </div>
    </div>${TAG}`;
  },

  // 4. Later that evening: spoiler-safe home, plus an opt-in share offer
  later(S) {
    const vhid = `<div class="hidden-art">${vthumb('papa', 9)}</div><div class="hidden-label">${icon('eyeOff', 46)}Saved for after<br>you watch</div>`;
    return `<div class="hero"><div class="art" style="filter:brightness(.8)">${stadiumArt()}</div><div class="shade"></div></div>
    ${sidebar('home')}
    <div class="hero-text">
      <div class="provider">${icon('family', 30)} Familia Ríos · Watch Party</div>
      <div class="title-xl">USA vs Colombia</div>
      <div class="meta"><span class="live dim">RECORDED</span> 1 hr 58 min <span class="sep">·</span> ${icon('eyeOff', 28)} Score hidden until you watch</div>
      <div class="social">${stack(['mama', 'papa', 'andres'], 56)} Mamá, Papá and Tío Andrés watched live · 31 reactions saved for you</div>
      <div class="row-btns" style="margin-top:6px"><span class="btn" ${F('play', 'go:watch')}>${icon('play', 26)} Play with Reactions</span><span class="btn" ${F('playquiet', 'quiet')}>Play Without</span></div>
    </div>
    <div class="pager"><i class="on"></i><i></i><i></i><i></i><i></i></div>
    <div class="row" style="top:606px">
      ${famHead('Shared with you')}
      <div class="cards">
        <div class="card" ${F('spoil', 'go:watch')}>
          <div class="thumb">${sportThumb(`${icon('eyeOff', 40)}<b>Final</b>Score hidden`)}</div>
          <div class="lk"><div class="t">USA vs Colombia</div><div class="s">${icon('people', 24)} Watch party · 31 reactions</div></div>
        </div>
        <div class="card" ${F('papavn2', 'toast:Papá’s note about the match unlocks after you watch.')}>
          <div class="thumb">${vhid}</div>
          <div class="lk"><div class="t">Papá left a voice note</div><div class="s">${face('papa', 30)} About the match</div></div>
        </div>
        <div class="card nudge ${S.shared ? 'done' : ''}" ${F('nudge', 'share')}>
          <div class="thumb"><div class="mini">${posterBarrio()}</div><div class="ask">${S.shared ? 'Shared with Familia Ríos' : 'Share Mi Barrio with the family?'}<br><span class="plus">${icon(S.shared ? 'check' : 'plus', 17)} ${S.shared ? 'Shared · Undo' : 'Share'}</span></div></div>
          <div class="lk"><div class="t">${S.shared ? 'Only this title is shared' : 'You finished Mi Barrio'}</div><div class="s">${S.shared ? 'Nothing else you watch' : 'Tuesday · only you see this'}</div></div>
        </div>
        <div class="card" ${F('photo1b', 'react:photo1:❤️')}>
          <div class="thumb">${monserrateArt()}${reactionsLabel(S.reacts.photo1)}</div>
          ${tray('photo1', S.picked.photo1)}
          <div class="lk"><div class="t">Monserrate this morning</div><div class="s">${face('mama', 30)} Mamá · 5 hr ago</div></div>
        </div>
      </div>
    </div>${TAG}`;
  },

  // 5. The recording, with reactions pinned to the match clock and floating glass controls
  watch(S, anim) {
    const live = S.party === 'live';
    const quiet = S.quiet;
    // 1:58:00 recording. Second half runs 17 min behind the match clock, so 63:12 is 1:20:12 in.
    const prog = (63 * 60 + 12 + 17 * 60) / 7080;
    const mk = (p, e) => `<span class="mk" style="left:${p * 100}%">${e}</span>`;
    const markers = quiet ? '' : mk(0.12, '😮') + mk(0.34, '❤️') + (anim ? '' : mk(prog, '🎉⚽🙌'));
    const note = (k, e, w) => `<div class="note glass">${face(k, 64)}<div class="nt"><span class="nn">${PEOPLE[k].name}</span><span class="nw">${w}</span></div><span class="ne">${e}</span></div>`;
    const lea = S.leaReact ? `<div class="note glass you in">${face('lea', 64)}<div class="nt"><span class="nn">You and Jo</span><span class="nw">Sent to the watch party</span></div><span class="ne">${S.leaReact}</span></div>` : '';
    const w = live ? 'Just now' : 'Watched live · 63’';
    return `<div style="position:absolute;inset:0">${pitchArt()}</div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.3) 0%,rgba(0,0,0,0) 20%,rgba(0,0,0,0) 58%,rgba(0,0,0,.55) 100%)"></div>
    <div class="scorebug ${anim ? '' : 'goal'}" id="bug"><div>${flagUS(40)} USA</div><div class="sc" id="sc">${anim ? '0 – 0' : '0 – 1'}</div><div>COL ${flagCO(40)}</div><div class="clk" id="clk">${anim ? '62:58' : '63:12'}</div></div>
    <div class="goal-flash" id="goal">GOL</div>
    ${quiet ? '' : `<div class="notes ${anim ? 'wait' : ''}" id="bubbles">${note('andres', '🙌', w)}${note('papa', '⚽', w)}${note('mama', '🎉', w)}${lea}</div>`}
    <div class="transport glass">
      <div class="tr-top">
        <div><div class="tr-title">USA vs Colombia</div><div class="tr-sub">${live ? '<span class="live" style="height:26px;font-size:15px">LIVE</span> Watch party with Familia Ríos' : quiet ? 'Recording · reactions off' : 'Recording · watch party with Familia Ríos'}</div></div>
        <div class="tr-acts">${['😂', '😮', '❤️', '⚽', '👏', '🎉'].map(e => `<span class="emo ${S.leaReact === e ? 'picked' : ''}" ${F('w-' + e, 'leareact:' + e)}>${e}</span>`).join('')}<span class="btn" ${F('skip', 'go:full')}>Skip to Full Time</span></div>
      </div>
      <div class="scrub">
        <div class="track"><div class="fill" id="fill" style="width:${prog * 100}%"></div><div class="knob" id="knob" style="left:${prog * 100}%"></div>${markers}
        ${live || quiet ? '' : `<span class="ahead" style="left:calc(${prog * 100}% + 120px)">${icon('eyeOff', 22)} Reactions ahead stay hidden</span>`}</div>
        <div class="times"><span id="t-el">1:20:12</span><span>−37:48</span></div>
      </div>
    </div>${TAG}`;
  },

  // 6. Full time: talk about it
  full(S) {
    const t = times(S);
    return `<div class="dimmed-art">${pitchArt()}</div>
    <div class="ft-head">
      <div class="provider">${icon('family', 30)} Full Time · Watch Party</div>
      <div class="score-big">${crest('us', 96)} USA <span class="n">1 – 1</span> Colombia ${crest('co', 96)}</div>
      <div class="meta">${S.party === 'live' ? 'You watched live with Mamá, Papá and Tío Andrés' : 'You and Jo watched the recording · Mamá, Papá and Tío Andrés watched live'}</div>
    </div>
    <div class="tiles">
      <div class="tile glass" ${F('vn', 'go:voice')}>
        <div class="ti">${icon('mic', 44)}</div>
        <div class="tt">Leave a Voice Note</div>
        <div class="ts">It’s ${t.there} in Colombia. Familia Ríos will hear it when they wake up.</div>
      </div>
      <div class="tile glass" ${F('ft', 'facetime')}>
        <div style="position:relative;width:96px;height:96px">${face('vale', 96)}<span class="ft-badge" style="left:64px;top:64px">${icon('video', 22)}</span></div>
        <div class="tt">FaceTime Valentina</div>
        <div class="ts">On iPhone · ${t.there} in Medellín</div>
      </div>
      <div class="tile glass">
        <div class="emo-row">${['🎉', '❤️', '😮', '⚽'].map(e => `<span class="emo" ${F('ft-' + e, 'sendreact:' + e)}>${e}</span>`).join('')}</div>
        <div class="tt">Send a Reaction</div>
        <div class="ts">Goes to everyone in the watch party.</div>
      </div>
    </div>
    ${S.modal === 'facetime' ? `<div class="modal-bg"><div class="alert">
      ${face('vale', 110)}
      <div class="a-t">It’s ${t.there} for Valentina</div>
      <div class="a-s">She may be asleep. A voice note can wait until morning.</div>
      <div class="a-btns"><span class="btn" ${F('m-vn', 'go:voice')}>Leave a Voice Note</span><span class="btn" ${F('m-call', 'callanyway')}>Call Anyway</span><span class="btn" ${F('m-cancel', 'closemodal')}>Cancel</span></div>
    </div></div>` : ''}${TAG}`;
  },

  // 7. Hands-free Siri voice note that floats a topic
  voice(S, anim) {
    const words = 'What a game! Jo and I are thinking about coming home in December.'.split(' ');
    const aud = { family: ['Familia Ríos', ['mama', 'papa', 'abuela', 'vale']], both: ['Familia Ríos and Familia Medina', ['mama', 'papa', 'vale', 'andres']], vale: ['Valentina only', ['vale']] }[S.audience];
    return `<div class="dimmed-art">${pitchArt()}</div>
    <div class="siri"></div>
    <div class="siri-ask">“Siri, leave a voice note for the family.”</div>
    <div class="vpanel glass">
      <div class="vp-head"><span class="mic">${icon('mic', 32)}</span><div>Voice Note<div class="sub">0:09</div></div><span class="to">To ${aud[0]} ${stack(aud[1], 52)}</span></div>
      <div class="transcript ${anim ? 'typing' : ''}" id="tx">“${words.map(w => `<span class="w">${w}</span>`).join(' ')}”</div>
      ${wave(60, 31, 70, 'rgba(255,255,255,.92)')}
      <div class="vp-foot">
        <span class="chip">${crest('us', 30)} ${crest('co', 30)} About USA vs Colombia</span>
        <span style="margin-left:auto" class="row-btns">
          <span class="btn" ${F('send', 'send')}>Send</span>
          <span class="btn" ${F('redo', 'redo')}>Redo</span>
          <span class="btn" ${F('who', 'audience')}>${icon('people', 28)} Choose Who Hears It</span>
        </span>
      </div>
    </div>
    <div class="vp-note">Hands-free on the newest Apple TV. On other TVs and phones, hold the remote’s mic button.</div>${TAG}`;
  },

  // 8. Next morning, Mamá's Android phone
  mama(S, anim) {
    const wavePlayed = anim ? 0 : 0.42;
    const barrio = S.shared ? `<div class="pcard"><div class="pmini"><div class="im">${posterBarrio()}</div><div><div class="ph">${face('lea', 30)} Lea shared a show</div><div class="q dim" style="margin-top:6px">Mi Barrio · she finished it Tuesday</div></div></div></div>` : '';
    const leaLine = S.leaReact ? `<div class="q dim">Lea reacted ${S.leaReact} when Colombia scored (63’)</div>` : '';
    return `<div class="morning-bg"><div class="art">${monserrateArt()}</div></div>
    <div class="morning-cap">
      <div class="k">7:05 AM · Bogotá</div>
      <div class="h">Next morning,<br>Mamá’s phone</div>
      <div class="p">The Apple TV app on an Android phone. FaceTime can’t start a call from Android, so there’s no call button. Voice notes and reactions do the work.</div>
    </div>
    <div class="phone"><div class="scr">
      <div class="sbar"><span>7:05</span><span class="cam"></span><span class="icons"><svg width="22" height="16" viewBox="0 0 22 16"><rect x="0" y="10" width="4" height="6" rx="1" fill="#fff"/><rect x="6" y="7" width="4" height="9" rx="1" fill="#fff"/><rect x="12" y="4" width="4" height="12" rx="1" fill="#fff"/><rect x="18" y="0" width="4" height="16" rx="1" fill="#fff" opacity=".4"/></svg><svg width="28" height="16" viewBox="0 0 28 16"><rect x=".5" y=".5" width="24" height="15" rx="4" fill="none" stroke="#fff" opacity=".6"/><rect x="3" y="3" width="17" height="10" rx="2" fill="#fff"/><rect x="25.5" y="5" width="2" height="6" rx="1" fill="#fff" opacity=".6"/></svg></span></div>
      <div class="ph-head"><div><div class="ts">Familia Ríos</div><div class="tt">Family</div></div>${stack(['lea', 'jo', 'papa', 'vale'], 40)}</div>
      <div class="sec">New from Lea and Jo ${icon('chevron', 16)}</div>
      <div class="pcard">
        <div class="ph">${face('lea', 34)} Lea <span class="w">· Voice note · 9:26 PM</span></div>
        <div class="pplay"><span class="pb" ${F('pplay', 'pplay')}>${icon('play', 22)}</span><div class="wv" id="pwave">${wave(34, 31, 40, '#ffffff', wavePlayed)}</div><span class="pt">0:09</span></div>
        <div class="q">“What a game! Jo and I are thinking about coming home in December.”</div>
        <div class="preacts">${['❤️', '😍', '🙏', '🎉'].map(e => `<span class="emo ${S.mamaReact === e ? 'picked' : ''}" ${F('p-' + e, 'mamareact:' + e)}>${e}</span>`).join('')}<span class="preply" ${F('preply', 'ptoast:Recording a reply for Lea…')}>${icon('mic', 18)} Reply</span></div>
      </div>
      <div class="pcard"><div class="pmini"><div class="im"><div class="smini">${crest('us', 34)} 1 – 1 ${crest('co', 34)}</div></div><div><div class="ph">Watch party</div><div class="q dim" style="margin-top:6px">Lea and Jo watched USA vs Colombia</div></div></div>${leaLine}</div>
      ${barrio}
      <div class="ptabs"><span>${icon('home', 26)}Home</span><span>${icon('tvapp', 26)}Apple TV</span><span class="on">${icon('family', 26)}Family</span><span>${icon('search', 26)}Search</span></div>
      ${S.ptoast ? `<div class="ptoast">${S.ptoast}</div>` : ''}
    </div></div>
    <div class="concept-tag dark">Concept prototype · not affiliated with Apple · people and shows are fictional</div>`;
  },

  // 9. Three weeks later: the trip becomes a family goal, with the nudges Lea chose
  goals(S) {
    const step = (state, title, sub, extra = '') => `<div class="gs ${state}"><span class="gs-mark">${state === 'done' ? icon('check', 26) : ''}</span><div class="gs-t"><b>${title}</b><span>${sub}</span></div>${extra}</div>`;
    const weeks = [['sent', 'Sent'], ['skip', 'Skipped'], ['sent', 'Sent'], [S.skipWeek ? 'skip' : 'next', S.skipWeek ? 'Skipped' : 'Sunday']];
    const nudge = (k, title, sub) => `<div class="nrow ${S.nudges[k] ? '' : 'off'}" ${F('n-' + k, 'nudge:' + k)}><div class="nr-t"><b>${title}</b><span>${sub}</span></div><span class="nr-v">${S.nudges[k] ? 'On' : 'Off'}</span></div>`;
    return `<div class="goals-bg"></div>
    ${sidebar('family')}
    <div class="g-head">
      <div class="provider">${icon('family', 30)} Familia Ríos · Goals</div>
      <div class="title-l">Diciembre en Bogotá</div>
      <div class="meta">Lea and Jo visit for the holidays <span class="sep">·</span> Dec 20 – Jan 3</div>
      <div class="social">${stack(['mama', 'papa', 'abuela', 'vale'], 52)} Shared with Familia Ríos <span class="g-by">· set by you</span></div>
    </div>
    <div class="g-count glass">
      <div class="g-art">${homesArt().replace('viewBox="0 0 900 1080"', 'viewBox="90 120 730 690"')}</div>
      <div class="g-num"><b>12</b><span>days until Bogotá</span><em>Seattle → Bogotá</em></div>
    </div>
    <div class="g-panel g-steps glass">
      <div class="gp-h">On the way to December</div>
      ${step('done', 'Bring up the trip', 'Your voice note after USA vs Colombia')}
      ${step('done', 'Watch a match together', 'USA vs Colombia · 31 reactions')}
      ${step(S.goalRsvp ? 'done' : 'next', 'Colombia vs Brazil watch party', 'Saturday · 5:00 PM here, 8:00 PM in Bogotá', `<span class="btn sm ${S.goalRsvp ? 'on-g' : ''}" ${F('g-rsvp', 'rsvp')}>${S.goalRsvp ? icon('check', 24) + ' You’re In' : icon('people', 24) + ' Join'}</span>`)}
      ${step('next', 'Ajiaco night at Mamá’s', `${face('mama', 28)} Mamá added this · Dec 21`)}
      <div class="g-week">
        <div class="gw-t"><b>Your goal: a Sunday voice note</b><span>Skipping a week resets nothing</span></div>
        <div class="gw-dots">${weeks.map(([c, l]) => `<span class="gw ${c}"><i></i>${l}</span>`).join('')}</div>
        <span class="btn sm" ${F('g-skip', 'skipweek')}>${S.skipWeek ? 'Undo Skip' : 'Skip This Sunday'}</span>
      </div>
    </div>
    <div class="g-panel g-nudges glass">
      <div class="gp-h">Nudges you chose <span>Change these anytime</span></div>
      ${nudge('match', 'Match-day invites', 'The day before Colombia plays, invite the family.')}
      ${nudge('sunday', 'Sunday voice note', 'Sundays at 9 AM, noon in Bogotá. Skip any week.')}
      ${nudge('recap', 'Monthly family recap', 'What Familia Ríos shared and watched together. No scores.')}
      ${nudge('days', 'Big days', 'Birthdays and anniversaries the family chose to add.')}
      <div class="gp-foot">${icon('lock', 24)} The plan only sends nudges you turned on. No streaks.</div>
    </div>${TAG}`;
  },
};
