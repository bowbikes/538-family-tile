// Familia Ríos: low-fi sketch storyboard for the sprint 3 redo.
// Seven 1920x1080 frames. ?s=N opens frame N; ?shot hides the viewer for render.ps1.
(() => {
'use strict';
const P = new URLSearchParams(location.search);

// ---------- doodles ----------
const ICON = {
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M12 8.2l3.2 2.3-1.2 3.8h-4l-1.2-3.8z"/><path d="M12 3v5.2M15.2 10.5l5-1.5M14 14.3l3 4.2M10 14.3l-3 4.2M8.8 10.5l-5-1.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  micoff: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7M3 3l18 18"/>',
  cam: '<rect x="2.5" y="6.5" width="13" height="11" rx="2"/><path d="M15.5 10.5l6-3.5v10l-6-3.5"/>',
  camoff: '<rect x="2.5" y="6.5" width="13" height="11" rx="2"/><path d="M15.5 10.5l6-3.5v10l-6-3.5M2 3l20 18"/>',
  pen: '<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M14.5 6l3 3"/>',
  play: '<path d="M7 4.5v15l12.5-7.5z"/>',
  check: '<path d="M4.5 12.5l5 5L20 7"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.8"/><path d="M3 17l5-4.5 4 3.5 3.5-3 5.5 5"/>',
  speech: '<path d="M4 5h16v10.5H10L5 19.5v-4H4z"/>',
  star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/>',
  spark: '<path d="M11 3c.8 4.6 2.4 6.2 7 7-4.6.8-6.2 2.4-7 7-.8-4.6-2.4-6.2-7-7 4.6-.8 6.2-2.4 7-7zM19 15c.3 1.8 1 2.5 2.8 2.8-1.8.3-2.5 1-2.8 2.8-.3-1.8-1-2.5-2.8-2.8 1.8-.3 2.5-1 2.8-2.8z"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c2 2 5 2 7 0"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2.8"/>',
  door: '<path d="M14 4H5v16h9M10 12h10M17 9l3 3-3 3"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
  headph: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-1.5V4a1.5 1.5 0 0 1 3 0v7m0-5.5a1.5 1.5 0 0 1 3 0V12m0-4a1.5 1.5 0 0 1 3 0v6c0 4-2.5 7-7 7-3 0-4.5-1.5-6-4l-2.5-4.5a1.5 1.5 0 0 1 2.5-1.6L8 13"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3.5 2.7-5.5 5.5-5.5s5 2 5.5 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 13.7c2.6-.4 4.6 1.4 5 4.8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  pot: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6c0-1.5 1-1.5 1-3M14 6c0-1.5 1-1.5 1-3"/>',
};
const ic = (name, size = 26) => `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24">${ICON[name]}</svg>`;

const HAIR = {
  mama: '<path d="M17 28c-4-10 3-17 8-15 3-5 11-5 14 0 6-2 11 6 8 15"/><path d="M16 29c-4 3-3 8 1 9M48 29c4 3 3 8-1 9"/>',
  papa: '<path d="M17.5 25c0-8 6.5-12.5 14.5-12.5S46.5 17 46.5 25c-4-3-9-4-14.5-4s-10.5 1-14.5 4z" class="f"/><path d="M26.5 33.5c2.5-1.8 8.5-1.8 11 0" stroke-width="3.4"/>',
  abuela: '<circle cx="32" cy="9" r="4.5"/><path d="M17.5 26c1-8 7-11.5 14.5-11.5S45.5 18 46.5 26"/><circle cx="27" cy="29" r="4.3"/><circle cx="37" cy="29" r="4.3"/><path d="M31.3 29h1.4"/>',
  vale: '<path d="M16.5 43V28c0-10 7-15 15.5-15S47.5 18 47.5 28v15"/><path d="M19 22c7 1 15-2 19-8"/>',
  lea: '<path d="M17.5 26c1-8 7-12.5 14.5-12.5S45.5 18 46.5 26"/><path d="M19 21c6 0 12-2 15-7M44 17c7-1 10 5 8 13"/>',
  jo: '<path d="M17.5 25c1-7.5 7-11.5 14.5-11.5 8 0 13.5 4 14.5 11.5-7-3.5-16-4.5-29 0z" class="f"/>',
  tio: '<path d="M17 22c0-7 7-11.5 15-11.5S47 15 47 22z" class="f"/><path d="M46 22h11"/>',
};
const face = (who, size = 48) => `<svg class="face" width="${size}" height="${size}" viewBox="0 0 64 64">`
  + `<path d="M9 63c3-11 12-16 23-16s20 5 23 16"/><circle cx="32" cy="29" r="15"/>${HAIR[who] || ''}`
  + `<path d="M27 29h.01M37 29h.01" stroke-width="3.6"/><path d="M27.5 ${who === 'papa' ? 37.5 : 35.5}q4.5 3.5 9 0"/></svg>`;

const xbox = (label, w, h, cls = '') => `<div class="xbox sk ${cls}" style="width:${typeof w === 'number' ? w + 'px' : w};height:${h}px">`
  + `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M2 2L98 98M98 2L2 98"/></svg>${label ? `<span>${label}</span>` : ''}</div>`;

const wave = (n = 18, h = 30, seed = 7) => {
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  let d = '';
  for (let i = 0; i < n; i++) { const bh = 5 + rnd() * (h - 6); d += `M${i * 6 + 3} ${((h - bh) / 2).toFixed(1)}v${bh.toFixed(1)}`; }
  return `<svg class="ic" width="${n * 6}" height="${h}" viewBox="0 0 ${n * 6} ${h}"><path d="${d}" stroke-width="2.6"/></svg>`;
};

const tap = (html, blk = false) => `<span class="tapw${blk ? ' blk' : ''}">${html}<svg class="scrib" viewBox="0 0 120 60" preserveAspectRatio="none">`
  + `<path d="M14 33C10 15 40 6 66 7s46 10 45 25-27 22-54 21S9 46 13 27c2-8 13-15 25-18"/></svg></span>`;
const btn = (label, o = {}) => {
  const b = `<span class="btn sk${o.p ? ' p' : ''}${o.big ? ' big' : ''}${o.tap ? ' go' : ''}">${o.icon ? ic(o.icon, o.big ? 30 : 22) : ''}${label}</span>`;
  return o.tap ? tap(b, o.big) : b;
};
const tog = (on) => `<span class="tog${on ? ' on' : ''}"><i></i></span>`;
const radio = (on) => `<span class="radio${on ? ' on' : ''}"></span>`;
const note = (text, tag = '', rot = -1, cls = '') => `<div class="note ${cls}" style="--rot:${rot}deg">${text}${tag ? `<em>${tag}</em>` : ''}</div>`;
const arrow = (top = 250) => `<svg class="harrow" width="100" height="60" viewBox="0 0 100 60" style="margin-top:${top}px"><path d="M8 38C32 10 66 12 90 30"/><path d="M75 19l16 12-18 6"/></svg>`;

const phone = (inner, { label = '', bar = '9:41', h = 560, w = 320 } = {}) => `<div>${label ? `<div class="devlabel">${label}</div>` : ''}`
  + `<div class="phone sk" style="width:${w}px;height:${h}px"><div class="ph-bar"><span>${bar}</span><span class="ph-cam"></span><span>●●●</span></div>`
  + `<div class="ph-scr">${inner}</div><div class="ph-home"></div></div></div>`;
const tv = (inner, w, label = '') => {
  const h = Math.round((w - 24) * 9 / 16) + 24;
  return `<div class="tvw" style="width:${w}px">${label ? `<div class="devlabel">${label}</div>` : ''}`
    + `<div class="tv sk" style="height:${h}px"><div class="tv-scr">${inner}</div></div><div class="tv-stand"></div></div>`;
};
const head = (chip, title, sub) => `<header class="fh"><span class="chip sk">${chip}</span><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</header>`;

// ---------- frames ----------
const FRAMES = [
{ label: 'Onboarding', html: () => `
${head('First use', 'Onboarding: Mamá’s first two minutes', 'On Mamá’s Android phone. For relatives who aren’t sure about tech: benefits first, then one small win at a time.')}
<div class="corner">${note('Shown in English here. Mamá sees it in Spanish.', '', 2, 'w')}</div>
<div class="body flow ob">
  <div class="col" style="width:320px">
    ${phone(`<div class="ph-head wa"><span class="small">‹</span>${face('lea', 38)}<b>Lea</b></div>
      <div class="chat">
        <div class="bub sk">Mamá! I set up a Family Zone for us. Saturday’s match photos are in there</div>
        ${tap(`<div class="bub sk go linkcard">${xbox('', '100%', 64)}<b>Familia Ríos · Family Zone</b><small>No app, no password</small></div>`)}
        <div class="bub sk">Tap it, I’ll see you inside</div>
      </div>
      <div class="ph-input">Message</div>`)}
    ${note('Lea or Valentina sends the invite in WhatsApp, where Mamá already is. No app, no account.', 'lower cost to join · helping relationship', -1.5)}
  </div>
  ${arrow(230)}
  <div class="col" style="width:320px">
    ${phone(`<div class="ph-head center"><b>Family Zone</b></div>
      <div class="pad">
        <h3>Hola, Mamá</h3>
        <p class="muted">Here’s what you get:</p>
        <div class="ben">${ic('photo', 42)}<span>See Lea’s photos and videos</span></div>
        <div class="ben">${ic('ball', 42)}<span>Watch fútbol together, even far apart</span></div>
        <div class="ben">${ic('speech', 42)}<span>Talk with one button</span></div>
        ${btn('Show me', { p: true, big: true, tap: true })}
        <p class="link c">Ask Valentina to help me</p>
      </div>`)}
    ${note('Benefits first, in her terms: what she gets, not how it works.', 'perceived benefits · pros before cons', 1.2)}
  </div>
  ${arrow(230)}
  <div class="col" style="width:320px">
    ${phone(`<div class="ph-head center"><b>Let’s try one thing</b><small>step 1 of 3</small></div>
      <div class="pad">
        ${xbox('Lea at the stadium', '100%', 170)}
        <p class="c">Tap the heart to tell Lea you saw it</p>
        <div class="c">${tap(`<span class="bigheart go">${ic('heart', 70)}</span>`)}</div>
        <p class="link c">${ic('play', 18)} Watch Valentina do it</p>
      </div>`)}
    ${note('One small, sure win. If she’d rather watch first, Valentina shows how in a short video.', 'self-efficacy: mastery + modeling', -1)}
  </div>
  ${arrow(230)}
  <div class="col" style="width:320px">
    ${phone(`<div class="ph-head center"><b>¡Lo hiciste!</b></div>
      <div class="pad">
        <div class="c done">${ic('check', 58)}</div>
        <p class="c">Lea saw your heart</p>
        <div class="bub sk reply">${face('lea', 30)} Mamá!! You’re a pro</div>
        <div class="nextbox sk"><span class="small">Next · step 2 of 3</span><br>Send a voice note: hold the button and talk</div>
        <div class="row2">${btn('Try it', { p: true, tap: true })}<span class="link">Later is fine</span></div>
      </div>`)}
    ${note('Lea cheers her on, not the app. Each next step is a bit bigger, and always optional.', 'encouragement · small steps first', 1.5)}
  </div>
</div>` },

{ label: 'Family Zone', html: () => `
${head('Every day', 'Apple TV Family Zone: a virtual third space', 'A place the family hangs out around shared things: photos, videos, voice notes and doodles.')}
<div class="body split">
  ${tv(`<div class="tvc fz">
    <div class="tv-top"><b>Familia Ríos · Family Zone</b><span class="here">here now ${face('mama', 44)}${face('vale', 44)}<i class="live-dot"></i></span></div>
    <div class="fz-grid">
      <div class="fz-main">
        ${xbox('Monserrate, from Mamá', '100%', 318, 'focus')}
        <div class="react sk">
          <span class="rx">${ic('heart', 30)}</span><span class="rx">${ic('smile', 30)}</span><span class="rx">${ic('ball', 30)}</span>
          <span class="sep"></span>
          <span class="rx">${ic('mic', 28)} Voice</span><span class="rx">${ic('pen', 28)} Draw</span><span class="rx">${ic('photo', 28)} Photo back</span>
        </div>
        <span class="small">Reply your way: a tap, your voice, a doodle, or a photo back</span>
        <div class="dropin sk">${face('mama', 44)}<span><b>Mamá is here</b>, looking at the trip photos</span>${btn('Say hola', { icon: 'mic' })}${btn('Look together', { p: true, icon: 'people' })}</div>
      </div>
      <div class="fz-side">
        <div class="tile sk">${xbox('', 104, 64)}<div><b>Papá</b><br>${ic('play', 18)} asado clip · 0:31</div></div>
        <div class="tile sk"><div class="tico">${wave(14, 34, 3)}</div><div><b>Abuela</b><br>ajiaco recipe · 0:42</div></div>
        <div class="tile sk"><div class="tico">${ic('pen', 40)}</div><div><b>Valentina</b><br>drew on Lea’s photo</div></div>
        <div class="tile sk"><div class="tico">${ic('star', 40)}</div><div><b>Valentina</b> says<br>watch Mi Barrio, ep 3</div></div>
      </div>
    </div>
    <div class="strip">
      <span class="chipx sk">${ic('cal', 26)} Sat 5:00 PM · Watch party: Colombia vs Brazil · 4 going</span>
      <span class="chipx sk">${ic('star', 26)} Trip board: Diciembre en Bogotá</span>
    </div>
  </div>`, 1220, 'Lea’s TV, Family Zone')}
  <div class="notes">
    ${note('A place, not a feed: you can see who’s here now and drop in.', 'third space · relatedness', -1.5)}
    ${note('Everyone posts, not just Lea: Abuela’s recipe, Papá’s clip.', 'two-sided · the family has a role', 1.2)}
    ${note('Reply your way, with whatever is easiest for each relative.', 'multi-modal · lower cost of participating', -0.8)}
    ${note('Lea picks who sees each thing she shares. Private by default.', 'autonomy · default option', 1)}
  </div>
</div>` },

{ label: 'Smart picks', html: () => `
${head('6 months in', 'Smart picks: what to watch, and when you’re all free', 'It learns when the family actually shows up in Family Zone, and every pick says why.')}
<div class="body split">
  ${tv(`<div class="tvc recs">
    <div class="tv-top"><b>${ic('spark', 30)} For Familia Ríos</b><span class="small">this week</span></div>
    <h4>Good times to watch together</h4>
    <div class="week">
      ${[['Mon', 1], ['Tue', 2], ['Wed', 3], ['Thu', 1], ['Fri', 2], ['Sat', 3], ['Sun', 5]].map(([d, n]) =>
        `<div class="day${d === 'Sun' ? ' best' : ''}"><span>${d}</span><div class="ppl">${'<i></i>'.repeat(n)}</div>${d === 'Sun' ? '<svg class="scrib" viewBox="0 0 120 60" preserveAspectRatio="none"><path d="M14 33C10 15 40 6 66 7s46 10 45 25-27 22-54 21S9 46 13 27c2-8 13-15 25-18"/></svg>' : ''}</div>`).join('')}
    </div>
    <div class="slots">
      <div class="slot sk best"><b>Sun 4:00 PM Seattle · 7:00 PM Bogotá</b><span class="who">${face('lea', 34)}${face('jo', 34)}${face('mama', 34)}${face('papa', 34)}${face('vale', 34)} usually around</span>${btn('Plan a watch party', { p: true, tap: true, icon: 'cal' })}</div>
      <div class="slot sk"><b>Wed 7:00 PM Seattle · 10:00 PM Bogotá</b><span class="who">${face('mama', 34)}${face('vale', 34)} usually around</span></div>
    </div>
    <h4>Watch together</h4>
    <div class="cards">
      <div class="rc">${xbox('', 150, 92)}<div><b>Colombia vs Brazil</b><br><span class="small">Sat · Papá, Tío and you follow Colombia</span></div></div>
      <div class="rc">${xbox('', 150, 92)}<div><b>Mi Barrio, season 2</b><br><span class="small">You and Valentina both finished season 1</span></div></div>
      <div class="rc">${xbox('', 150, 92)}<div><b>La Vuelta a Casa</b><br><span class="small">Abuela’s pick for family movie night</span></div></div>
    </div>
    <div class="goalrec sk">${ic('star', 30)}<span><b>A next family goal?</b> The Women’s World Cup starts June 24 in Brazil. Watch it together, or plan a visit around a match?</span>${btn('Suggest to family')}</div>
    <p class="why small">Why these? From when you use Family Zone and what you chose to share. Never your private watching. <span class="link">Change this</span></p>
  </div>`, 1220, 'Lea’s TV')}
  <div class="notes">
    ${note('Time zones are only 0–3 h apart. Schedules are the real barrier, so it suggests times people are actually free.', 'perceived behavioral control', -1.2)}
    ${note('Every pick says why (“Papá follows Colombia”), so it informs instead of pushing.', 'informational, not controlling (SDT)', 1)}
    ${note('It only learns from what people chose to share in Family Zone.', 'privacy', -0.8)}
    ${note('One tap turns a free slot into a watch party →', '', 1.4)}
  </div>
</div>` },

{ label: 'Watch party: plan', html: () => `
${head('6 months in', 'Watch parties: scheduling', 'Anyone in the family can start one. Live or later, with the time shown for each city.')}
<div class="body sched-row">
  <div class="col" style="width:1000px">
    ${tv(`<div class="tvc sched">
      <div class="tv-top"><b>New watch party</b><span class="small">started by Lea</span></div>
      <div class="sg">
        <div class="sg-l">${xbox('Colombia vs Brazil', 250, 150)}<p class="c small">women’s friendly · Sat</p></div>
        <div class="sg-r">
          <h5>When?</h5>
          <div class="opt">${radio(false)} Live · Sat 5:00 PM Seattle / 8:00 PM Bogotá</div>
          <div class="opt sel">${radio(true)} Later, together · Sun 4:00 / 7:00 PM <span class="tag">scores hidden</span><span class="tag y">${ic('spark', 16)} all free</span></div>
          <h5>Who?</h5>
          <div class="who">${['mama', 'papa', 'abuela', 'vale', 'tio', 'jo'].map((f) => `<span class="pick">${face(f, 50)}<i>${ic('check', 18)}</i></span>`).join('')}</div>
          <h5>Together how?</h5>
          <div class="opt sel">${radio(true)} ${ic('cam', 24)} Call while we watch <span class="tag">camera optional</span></div>
          <div class="opt">${radio(false)} ${ic('heart', 24)} Just reactions, no call</div>
          <div class="opt">${ic('bell', 24)} Reminder on everyone’s phone 30 minutes before</div>
          <div class="send"><span class="small">Join from a TV, a phone, or a WhatsApp link</span>${btn('Send invites', { p: true, tap: true })}</div>
        </div>
      </div>
    </div>`, 1000, 'Lea’s TV')}
    <div class="rsvp sk">${ic('people', 30)}<span><b>Going:</b> Mamá, Papá, Valentina, Jo · <b>Maybe:</b> Tío Andrés · Abuela replied “¡Vamos Colombia!”</span></div>
  </div>
  ${arrow(280)}
  <div class="col" style="width:320px">
    ${phone(`<div class="ph-head wa"><span class="small">‹</span>${face('lea', 38)}<b>Lea</b></div>
      <div class="chat">
        <div class="bub sk invite">${ic('ball', 30)} <b>Watch party</b><br>Colombia vs Brazil<br>Sun 7:00 PM your time<small>Watching later together. No spoilers.</small>
          <div class="rs">${btn('I’m in', { p: true, tap: true })}${btn('Maybe')}</div>
          <span class="link small">Add to calendar</span>
        </div>
        <div class="bub sk out">¡Listo! I’ll make popcorn</div>
      </div>
      <div class="ph-input">Message</div>`, { label: 'Papá’s phone', h: 580 })}
  </div>
  <div class="notes tight">
    ${note('Mamá or Papá can start one too. It isn’t only Lea’s job.', 'two-sided', -1.2)}
    ${note('Live, or later together with the score hidden.', 'no spoilers', 1)}
    ${note('Joining works from a WhatsApp link on any phone.', 'lower cost to join', -0.8)}
    ${note('A planned call with a topic replaces “so, how are you?”', 'specific goal · topic-based contact', 1.2)}
  </div>
</div>` },

{ label: 'Watch party: live', html: () => `
${head('6 months in', 'Watch parties: together, like a video call', 'The match on the big screen, the family around it. Drop in, drop out, camera optional.')}
<div class="body split">
  ${tv(`<div class="tvc live">
    <div class="lv">
      <div class="lv-main sk">
        <svg class="field" viewBox="0 0 400 250"><rect x="10" y="10" width="380" height="230" rx="4"/><path d="M200 10v230"/><circle cx="200" cy="125" r="32"/><rect x="10" y="78" width="46" height="94"/><rect x="344" y="78" width="46" height="94"/>
          <g class="pl"><path d="M120 70l8 8M128 70l-8 8M150 150l8 8M158 150l-8 8M240 95l8 8M248 95l-8 8M300 160l8 8M308 160l-8 8"/><circle cx="90" cy="120" r="5"/><circle cx="175" cy="60" r="5"/><circle cx="265" cy="185" r="5"/><circle cx="330" cy="115" r="5"/></g>
          <circle cx="352" cy="130" r="4" class="ball"/></svg>
        <span class="score sk">COL 1–0 BRA · 63’</span>
        <span class="fly f1 sk">${ic('ball', 26)} GOOOL! · Papá</span>
        <span class="fly f2 sk">${ic('heart', 24)} Abuela</span>
        <span class="fly f3 sk">${wave(10, 26, 5)} Mamá</span>
        <svg class="doodle" viewBox="0 0 200 120"><path d="M30 70C20 30 90 10 140 25s50 60-10 70S20 100 40 60"/><path d="M150 30l40-25"/></svg>
        <span class="dlabel">${ic('pen', 20)} Valentina</span>
        <div class="toast sk">${face('tio', 34)} Tío Andrés dropped in</div>
      </div>
      <div class="lv-side">
        <div class="vt sk talk">${face('mama', 76)}<span>Mamá</span></div>
        <div class="vt sk">${face('papa', 76)}<span>Papá</span></div>
        <div class="vt sk off"><b class="ini">A</b><span>Abuela ${ic('headph', 20)} listening</span></div>
        <div class="vt sk">${face('vale', 76)}<span>Valentina ${ic('phone', 18)}</span></div>
        <div class="vt sk me">${face('lea', 60)}${face('jo', 60)}<span>You</span></div>
      </div>
    </div>
    <div class="lv-bar">
      ${btn('Mute', { icon: 'mic' })}${btn('Camera off', { icon: 'camoff' })}${btn('React', { icon: 'heart' })}${btn('Draw', { icon: 'pen' })}${btn('Leave', { icon: 'door' })}
    </div>
  </div>`, 1300)}
  <div class="notes">
    ${note('Drop in, drop out. No one has to stay for all 90 minutes.', 'lower cost of participating', -1.2)}
    ${note('Camera optional: talking, reacting or just listening all count.', 'autonomy · boundaries', 1)}
    ${note('The talk is about the match, not Lea’s personal life.', 'topic-based contact', -0.8)}
    ${note('Open question: everyone needs the match in their own country (SharePlay rights).', 'moderator to test', 1.2, 'q')}
  </div>
</div>` },

{ label: 'Nudges: share', html: () => `
${head('6 months in', 'Nudges that help the family share', 'Small, specific invitations, aimed at whoever has gone quiet, not always Lea.')}
<div class="corner">${note('<b>Nudge rules</b><br>· Two a week at most, fewer over time<br>· Every nudge can be switched off<br>· Invitations, never “you should”<br>· Never about Lea’s personal life', 'tapering prompts · SDT', 1.5, 'w rules')}</div>
<div class="body flow spread">
  <div class="col" style="width:330px">
    ${phone(`<div class="ph-head center"><b>Family Zone</b></div>
      <div class="pad">
        <div class="notif sk"><div class="nh">${face('lea', 34)} from Lea</div><b>Lea loved your ajiaco recipe</b><span class="small">She sent a heart on Sunday</span></div>
        <p class="c big2">Share what you’re cooking this Sunday?</p>
        <div class="c">${tap(`<span class="holdmic go">${ic('mic', 58)}</span>`)}</div>
        <p class="c">Hold to talk</p>
        <p class="link c">Not this week</p>
      </div>`, { label: 'Abuela’s phone', w: 330 })}
    ${note('Aimed at the quiet side. Built on a heart Abuela actually got.', 'reciprocity', -1.2)}
  </div>
  <div class="col" style="width:760px">
    ${tv(`<div class="tvc endcard">
      ${xbox('', '100%', 340)}<span class="credits">Mi Barrio · season 1 · end credits</span>
      <div class="ov sk"><p>You finished <b>Mi Barrio</b>. Papá shared season 1 with the family last spring.</p><p><b>Send it to him?</b></p>
        <div class="rs">${btn('Send to Papá', { p: true, tap: true, icon: 'link' })}${btn('Not now')}</div>
        <span class="small">Only Papá will see this</span></div>
    </div>`, 760, 'Lea’s TV, right after the finale')}
    ${note('The right thing to the right person, at the moment it matters. She sees exactly who gets it.', 'just-in-time prompt · reminding of consequences', 1)}
  </div>
  <div class="col" style="width:330px">
    ${phone(`<div class="lock"><div class="time">6:12</div><div class="date">Friday</div>
        <div class="notif sk"><div class="nh">${ic('ball', 20)} Family Zone · now</div><b>Colombia plays tomorrow</b><span>Papá is hosting a watch party. 4 going. Join?</span>
          <div class="row">${btn('I’m in', { p: true, tap: true })}${btn('No thanks')}</div></div>
      </div>`, { label: 'Tío Andrés’s phone', w: 330 })}
    ${note('Match days are natural cues for the quieter relatives to join in.', 'cue trigger', -1)}
  </div>
</div>` },

{ label: 'Nudges: come back', html: () => `
${head('Lapsed', 'Nudges that welcome Lea back', 'Lea started a new job and hasn’t opened Family Zone in five weeks.')}
<div class="corner">${note('Timed to a fresh start: a big match, Día de la Madre, Navidad.', 'fresh start effect', 1.5)}</div>
<div class="body flow spread">
  <div class="col" style="width:330px">
    ${phone(`<div class="lock"><div class="time">8:03</div><div class="date">Thursday</div>
        <div class="bad"><div class="notif sk"><div class="nh">${ic('bell', 18)} Family Zone</div>You haven’t visited in 35 days. Your family misses you!</div>
          <svg class="xout" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M4 6L96 94M96 8L5 92"/></svg><span class="nope">not this</span></div>
        <div class="notif sk"><div class="nh">${face('mama', 30)} Mamá · Family Zone</div><b>Mamá shared a photo from El Campín</b>${xbox('', '100%', 50)}<span>Colombia plays Saturday!</span>
          <div class="row">${btn('', { icon: 'heart', tap: true })}${btn('Open')}</div></div>
      </div>`, { label: 'Lea’s phone', w: 330, h: 570 })}
    ${note('Her family brings her back, not the app. No guilt trips, no streaks.', 'no controlling pressure (SDT)', -1.2)}
  </div>
  <div class="col" style="width:760px">
    ${tv(`<div class="tvc catch">
      <div class="tv-top"><b>Welcome back, Lea</b><span class="small">${ic('clock', 20)} 2-minute catch-up</span></div>
      <div class="cu">
        <div>${xbox('Valentina’s graduation', '100%', 150)}</div>
        <div><div class="tile sk vn">${ic('pot', 40)}<span><b>Abuela</b><br>a new recipe · 0:50</span></div><div class="tile sk vn">${wave(12, 30, 9)}<span><b>Papá</b><br>voice note · 0:22</span></div></div>
      </div>
      <p class="c">That’s everything. Nothing unread, nothing to catch up on.</p>
      <div class="c">${btn('Watch Saturday’s match together?', { p: true, tap: true, icon: 'ball' })}</div>
    </div>`, 760, 'Lea’s TV')}
    ${note('Coming back is cheap: a short catch-up, no backlog.', 'lower cost to return', 1)}
  </div>
  <div class="col" style="width:330px">
    ${phone(`<div class="ph-head center"><b>Things change</b><small>still want these?</small></div>
      <div class="pad set">
        <div class="srow"><span>Match-day invites</span>${tog(true)}</div>
        <div class="srow"><span>Sunday voice note reminder</span>${tog(false)}</div>
        <div class="srow"><span>Monthly family recap</span>${tog(true)}</div>
        <div class="srow"><span>Who sees my photos</span><span class="link">Familia Ríos ›</span></div>
        ${btn('Looks good', { p: true, big: true, tap: true })}
      </div>`, { label: 'Lea’s phone, after she opens it', w: 330, h: 570 })}
    ${note('Her life changed, so it asks about her settings again.', 'autonomy', -1)}
  </div>
</div>` },
];

// ---------- viewer ----------
const stage = document.getElementById('stage');
const wrap = document.getElementById('wrap');
const dots = document.getElementById('dots');
const N = FRAMES.length;
let cur = Math.min(Math.max(parseInt(P.get('s'), 10) || 1, 1), N);

stage.innerHTML = FRAMES.map((f, i) => `<section class="frame" aria-label="${f.label}">${f.html()}`
  + `<footer class="ff"><span>Familia Ríos · Family Zone redo · rough sketch, not final UI</span><span>${i + 1} / ${N} · ${f.label}</span></footer></section>`).join('');
dots.innerHTML = FRAMES.map((f, i) => `<button data-i="${i + 1}">${i + 1} ${f.label}</button>`).join('');

function show(n) {
  cur = Math.min(Math.max(n, 1), N);
  stage.querySelectorAll('.frame').forEach((el, i) => el.classList.toggle('on', i === cur - 1));
  dots.querySelectorAll('button').forEach((el, i) => el.classList.toggle('on', i === cur - 1));
  const q = new URLSearchParams(location.search); q.set('s', cur);
  history.replaceState(null, '', '?' + q.toString().replace('shot=&', 'shot&').replace(/shot=$/, 'shot'));
}
function fit() {
  if (P.has('shot')) { wrap.style.width = '1920px'; wrap.style.height = '1080px'; stage.style.transform = 'none'; return; }
  const s = Math.min((innerWidth - 32) / 1920, (innerHeight - 90) / 1080);
  wrap.style.width = 1920 * s + 'px'; wrap.style.height = 1080 * s + 'px';
  stage.style.transform = `scale(${s})`;
}
if (P.has('shot')) document.body.classList.add('shot');
document.getElementById('prev').onclick = () => show(cur - 1);
document.getElementById('next').onclick = () => show(cur + 1);
dots.onclick = (e) => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); };
stage.onclick = (e) => { if (e.target.closest('.go')) show(cur + 1); };
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); show(cur + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
});
addEventListener('resize', fit);
fit(); show(cur);
})();
