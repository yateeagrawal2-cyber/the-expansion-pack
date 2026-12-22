/* ==========================================================================
   THE EXPANSION PACK
   UPDATED CONFIG + GAME ENGINE
   ========================================================================== */

const CONFIG = {
  editMode: true,

  names: { him: 'shub', her: 'yatu', tag: 'weedowmen' },

  /* ---------- PLAYER PROFILE ---------- */
  profile: {
    games: 'red dead redemption ii · minecraft · valorant · gta iv',
    agent: 'omen',
    weapon: 'vandal',
    traits: [
      { name: 'competitive', rating: 80 },
      { name: 'lovable', rating: 100 },
      { name: 'romantic', rating: 100 },
      { name: 'narcissist', rating: 40 }
    ],
    abilities: [
      { name: 'controls my mood', desc: 'one message and my whole day changes.', icon: 'sliders', rating: 90 },
      { name: 'lamejokes cracker', desc: 'terrible jokes. i laugh anyway.', icon: 'chat', rating: 75 },
      { name: 'deadly nerd', desc: 'big brain, zero chill.', icon: 'brain', rating: 85 }
    ],
    weaknesses: [
      { name: 'sending me snaps', desc: 'cannot resist sending me one.', icon: 'camera', rating: 85 },
      { name: "can't buy himself things", desc: 'treats everyone but himself.', icon: 'bag', rating: 70 },
      { name: 'me', desc: "his biggest weak spot. i'm not sorry.", icon: 'heart', rating: 100 }
    ]
  },

  /* ---------- AWARDS ---------- */
  awards: [
    { title: 'certified gamer', icon: 'gamepad', rarity: 'common', mission: 'm1', desc: 'valorant, minecraft, rdr2. the resume speaks.', unlock: 'complete mission 01' },
    { title: 'professional sleeper', icon: 'moon', rarity: 'common', mission: 'm2', desc: 'olympic level napping. gold medal pending.', unlock: 'complete mission 02' },
    { title: 'voice of the year', icon: 'mic', rarity: 'rare', mission: 'm2', desc: 'the most attractive thing about him. unanimous.', unlock: 'complete mission 02' },
    { title: 'the constant one', icon: 'flag', rarity: 'rare', mission: 'm2', desc: 'always been constant. always.', unlock: 'complete mission 02' },
    { title: 'duo queue unlocked', icon: 'heart', rarity: 'common', mission: 'm3', desc: 'best teammate across every game we play.', unlock: 'complete mission 03' },
    { title: 'logic diff', icon: 'brain', rarity: 'rare', mission: 'm3', desc: 'wins every argument. annoyingly.', unlock: 'complete mission 03' },
    { title: 'best lover', icon: 'spark', rarity: 'rare', mission: 'm4', desc: 'says "i love you" like it is nothing. it is everything.', unlock: 'complete mission 04' },
    { title: 'dedicated', icon: 'key', rarity: 'rare', mission: 'm4', desc: 'shows up, stays, and makes the effort.', unlock: 'complete mission 04' },
    { title: 'permanent player', icon: 'crown', rarity: 'rare', mission: 'm4', desc: 'no season end. no reset.', unlock: 'complete mission 04' },
    { title: 'best boyfriend of the year', icon: 'trophy', rarity: 'legendary', mission: 'all', desc: 'the final trophy. undefeated.', unlock: 'complete the entire expansion pack' }
  ],

  /* ---------- LETTER VAULT ---------- */
  letters: [
    {
      t: 'the beginning',
      m: 'm1',
      body: `hey there omen,

it's kind of funny how something that started with a game turned into something that became such a big part of my life. I'll always show this off to our kids.

from valorant to all the other random things we've played, I didn't expect to find someone I'd want to talk to this much and spend my entire life with. Yes, maybe i miss how we were in the beggining, but i love how we are now.

I love that we have our own little world, even with all the distance between us. The random conversations, the games, the calls, and all the tiny moments that probably seem ordinary but you have no idea how much they mean to me. You've always been my favourite escape from everything and ill always keep coming back to you.

I'm really glad we met. And I'm really glad it was you.

— your pocket sage`
    },
    {
      t: 'my favourite person',
      m: 'm2',
      body: `hi baby,

just a reminder that you're my favoutrite person.

I love how you can make an ordinary day better without even trying. Sometimes it's your voice, sometimes it's a random conversation, sometimes it's just seeing you on call.

You don't have to be entertaining or impressive all the time. You don't have to have everything figured out. You can have bad days, be quiet, be sleepy, or just exist.

I love you as you are. Not just the fun, happy, easy-to-love parts. All of you.

And yes, unfortunately, you're still stuck with me. I love you.

— yatu`
    },
    {
      t: 'through every screen',
      m: 'm3',
      body: `shub,

i hate this distance between us. I can't just randomly show up when u need me, annoy you or go on dates with you

But this distance doesnt change the love i have for you, i know these will be stories one day which we will share with people about our journey

I love our calls, our games, our stupid arguments, and the way we can turn the most random things into a whole conversation. I love that we keep finding ways to spend time together.

ye distance kuch nahi bigad sakta hamara, fas chuka hai tu mere saath baby.

i hate this distance but you're worth it.

— yatu`
    },
    {
      t: 'a promise',
      m: 'm4',
      body: `my shub,

I can't promise that every day will be perfect. We won't always agree, and sometimes we'll misunderstand each other and ye sab normal hai.

But I promise that I'll keep choosing honesty, respect, patience, and effort. I want us to be able to talk about things, listen to each other, and grow without making each other feel small. 

I want you to feel supported, appreciated, and safe being yourself with me.

And when things get busy or difficult, I hope we remember that we're on the same team.

I love you. That's not something I want you to have to guess.

Kabhi bhi distant mat hona when you need me, tere bina nai lagta jee

— yatu`
    }
  ],

  finalMessage: `and that's the end of this little expansion pack.

but not the end of us, obviously.

thank you for being everything that you are and im always going to love you. Happy New Year Jaan.

entering this year with you is a blessing and i want to always have that.

I will always love you.

happy new year, shubu.
— yatu`,

  /* ---------- MISSIONS ---------- */
  missions: [
    { id: 'm1', req: null, go: 'missions', t: 'garden of hearts', d: 'explore the garden and find 8 hidden hearts in 25 seconds.', xp: 100 },
    { id: 'm2', req: 'm1', go: 'missions', t: 'valorant: target practice', d: 'hit 8 moving targets in the shooting range.', xp: 150 },
    { id: 'm3', req: 'm2', go: 'missions', t: 'minecraft: crafting table', d: 'complete three crafting recipes.', xp: 150 },
    { id: 'm4', req: 'm3', go: 'missions', t: 'memory.exe', d: 'match all four pairs.', xp: 200 }
  ],

  /* ---------- RELATIONSHIP QUIZ ---------- */
  quiz: [
    ['who made the first move?', ['shub', 'yatu', 'both at the same time', 'neither'], 1],
    ['what was yatu’s first impression of him?', ['overconfident', 'creep', 'too quiet', 'suspiciously charming'], 1],
    ['what instantly makes yatu happy?', ['his voice', 'a kiss through the cam', 'him winning a game', 'a random snap'], 1],
    ['what does yatu find adorable?', ['when he rages', 'when he blushes after sweet words', 'when he gets competitive', 'when he gets sleepy'], 1],
    ['what describes shub best underneath everything?', ['soft', 'chaotic', 'mysterious', 'dramatic'], 0],
    ['what does their ideal day look like?', ['going out all day', 'watching a series separately', 'gaming and video calls', 'doing nothing but texting'], 2],
    ['what does yatu want him to always remember?', ['she is always right', 'she will always love him', 'he owes her snacks', 'she wins every argument'], 1],
    ['who is more dramatic?', ['shub', 'yatu', 'equally dramatic', 'depends on the game'], 1],
    ['who apologises first?', ['yatu', 'shub', 'both wait it out', 'whoever loses the argument'], 1],
    ['who loves more?', ['shub', 'yatu'], 1],
    ['favourite valorant agent of yatu?', ['jett', 'omen', 'sage', 'reyna'], 3],
    ['yatu ka favourite skin?', ['reaver', 'ayakashi', 'kuronami', 'bubblegum'], 1],
    ['which game did he make her play?', ['roblox', 'valorant', 'minecraft', 'among us'], 2],
    ['what is the most attractive quality yatu finds about him?', ['his voice', 'his hair', 'his hoodie'], 0]
  ]
};

/* ================= END OF CONFIG ================= */

const $ = s => document.querySelector(s);

const {
  names: N,
  profile: PR,
  missions: MISSIONS,
  quiz: QUIZ,
  letters: LETTERS,
  awards: AWARDS
} = CONFIG;

/* ---------- SAVED PROGRESS ---------- */
let S;

try {
  S = JSON.parse(localStorage.getItem('ep_state')) || {};
} catch (e) {
  S = {};
}

S.xp ??= 0;
S.done ??= [];
S.found ??= [];
S.music ??= true;
S.earnedAwards ??= [];
S.openedLetters ??= [];
S.quizDone ??= false;
S.quizScore ??= 0;
S.legendaryShown ??= false;
S.legendaryLetterOpened ??= false;

const save = () => localStorage.setItem('ep_state', JSON.stringify(S));

/* ---------- EDIT MODE ---------- */
const EDITABLE = {
  awards: AWARDS,
  abilities: PR.abilities,
  weaknesses: PR.weaknesses,
  traits: PR.traits
};

const EDIT = { on: false };

try {
  if (!CONFIG.editMode) throw 0;

  const sv = JSON.parse(localStorage.getItem('ep_edits') || '{}');

  for (const g in sv) {
    sv[g].forEach((it, i) => {
      if (EDITABLE[g] && EDITABLE[g][i]) {
        Object.assign(EDITABLE[g][i], it);
      }
    });
  }
} catch (e) {}

const persist = () =>
  localStorage.setItem('ep_edits', JSON.stringify(EDITABLE));

const ed = p =>
  ` data-p="${p}"${EDIT.on ? ' contenteditable="true" spellcheck="false"' : ''}`;

const icn = p => ` data-icon="${p}"`;

function setPath(p, v) {
  const k = p.split('.');
  let o = EDITABLE[k[0]];

  for (let i = 1; i < k.length - 1; i++) {
    o = o[k[i]];
  }

  o[k[k.length - 1]] = v;
}

document.addEventListener('focusout', e => {
  const p = e.target.dataset && e.target.dataset.p;
  if (!p || !EDIT.on) return;

  const r = p.endsWith('rating');

  setPath(
    p,
    r
      ? Math.max(0, Math.min(100, parseInt(e.target.textContent) || 0))
      : e.target.textContent.trim()
  );

  persist();

  if (r) nav(cur);
});

document.addEventListener('click', e => {
  const i = e.target.closest('[data-icon]');
  if (!EDIT.on || !i) return;

  const n = prompt('icon name? options: ' + Object.keys(P).join(', '));

  if (n && P[n]) {
    setPath(i.dataset.icon, n);
    persist();
    nav(cur);
  }
});

function toggleEdit() {
  EDIT.on = !EDIT.on;
  document.body.classList.toggle('editing', EDIT.on);
  nav(cur);
}

function resetEdits() {
  if (confirm('reset all in-site edits back to the CONFIG text?')) {
    localStorage.removeItem('ep_edits');
    location.reload();
  }
}

function copyEdits() {
  navigator.clipboard.writeText(JSON.stringify(EDITABLE, null, 1))
    .then(() => toast('copied. paste it to make your edits permanent'));
}
/* ---------- ICONS ---------- */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-7h6v7"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 8h6"/>',
  heart: '<path d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4c0 3 1 4 4 4M16 6h4c0 3-1 4-4 4M12 13v4M8 20h8"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  gamepad: '<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 10v5M4.5 12.5h5M16 11h.01M18 14h.01"/>',
  brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 4 3 3 0 0 0 2 4 3 3 0 0 0 3 4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 4 3 3 0 0 1-2 4 3 3 0 0 1-3 4z"/>',
  moon: '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l1-3h6l1 3"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 0 0 8 0M9 9h.01M15 9h.01"/>',
  flag: '<path d="M5 21V4h12l-2 4 2 4H5"/>',
  key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M3 13h18M8 9a2.5 2.5 0 1 1 4-2.5M16 9a2.5 2.5 0 1 0-4-2.5"/>'
};

const ic = n => `<svg viewBox="0 0 24 24">${P[n] || P.spark}</svg>`;

/* ---------- NAVIGATION ---------- */
const NAV = [
  ['lobby', 'lobby', 'home', null],
  ['profile', 'profile', 'user', null],
  ['missions', 'missions', 'target', null],
  ['almanac', 'almanac', 'book', null],
  ['stats', 'duo', 'heart', null],
  ['quiz', 'quiz', 'quiz', null],
  ['letters', 'letters', 'mail', null],
  ['ach', 'collection', 'trophy', null]
];

/* ---------- HELPERS ---------- */
const has = id => !id || S.done.includes(id);
const allDone = () => MISSIONS.every(m => S.done.includes(m.id));
const awardOn = a => S.earnedAwards.includes(a.title);
const pct = () => S.done.length / MISSIONS.length * 100;
const level = () => Math.floor(S.xp / 200) + 1;
const bar = p => `<div class="bar"><i data-w="${p}"></i></div>`;

const grow = () => requestAnimationFrame(() =>
  setTimeout(() => {
    document.querySelectorAll('.bar i[data-w]').forEach(i => {
      i.style.width = i.dataset.w + '%';
    });
  }, 60)
);

function toast(m) {
  const d = document.createElement('div');
  d.className = 'toast';
  d.innerHTML = m;
  $('#toasts').append(d);
  setTimeout(() => d.remove(), 4000);
}

function safe(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

const head = (t, sub) => `
<div class="head">
  <div><span class="mono rose">${sub || ''}</span><h2>${t}</h2></div>
  <div>
    <span class="mono gold">player 01: ${N.him} · player 02: ${N.her}</span>
    ${CONFIG.editMode ? `
      <button class="btn sm" onclick="toggleEdit()">${EDIT.on ? 'done editing' : 'edit mode'}</button>
      ${EDIT.on ? '<button class="btn sm" onclick="copyEdits()">copy my edits</button><button class="btn sm" onclick="resetEdits()">reset edits</button>' : ''}
    ` : ''}
  </div>
</div>`;

const stat = (g, i, it) =>
  `<div class="mono"><span${ed(`${g}.${i}.name`)}>${it.name}</span> · <span${ed(`${g}.${i}.rating`)}>${it.rating}</span></div>${bar(it.rating)}`;

const itemCard = (g, i, it) =>
  `<div class="card">
    <div class="ico"${icn(`${g}.${i}.icon`)}>${ic(it.icon)}</div>
    <b class="t"${ed(`${g}.${i}.name`)}>${it.name}</b>
    <p class="dim"${ed(`${g}.${i}.desc`)}>${it.desc}</p>
    ${bar(it.rating)}
    <span class="mono">rating <span${ed(`${g}.${i}.rating`)}>${it.rating}</span></span>
  </div>`;

const V = h => $('#view').innerHTML = h;

/* ---------- NAVIGATION ENGINE ---------- */
let cur = 'lobby';

function drawNav() {
  $('#nav').innerHTML = NAV.map(n =>
    `<div class="ni ${n[0] === cur ? 'on' : ''}" onclick="nav('${n[0]}')">${ic(n[2])}${n[1]}</div>`
  ).join('');
}

function nav(id) {
  const n = NAV.find(x => x[0] === id);
  if (!n) return;

  cur = id;
  drawNav();

  const v = $('#view');
  v.style.animation = 'none';
  void v.offsetWidth;
  v.style.animation = '';

  VIEWS[id]();
  grow();
  window.scrollTo(0, 0);
}

/* ---------- CELEBRATION EFFECTS ---------- */
let celebrationTimeout = [];

function stopCelebration() {
  celebrationTimeout.forEach(clearTimeout);
  celebrationTimeout = [];
  document.body.classList.remove('celebrating', 'grand-celebration');
  document.querySelectorAll('.confetti-piece').forEach(x => x.remove());
}

function celebrate(grand = false) {
  stopCelebration();

  document.body.classList.add('celebrating');
  if (grand) document.body.classList.add('grand-celebration');

  const amount = grand ? 150 : 55;
  const symbols = ['✦', '♥', '✧', '★'];

  for (let i = 0; i < amount; i++) {
    const p = document.createElement('span');
    p.className = 'confetti-piece';
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDelay = Math.random() * 1.8 + 's';
    p.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    p.style.fontSize = (9 + Math.random() * (grand ? 15 : 8)) + 'px';
    document.body.append(p);
  }

  celebrationTimeout.push(setTimeout(stopCelebration, grand ? 8500 : 5500));
}

/* ---------- MODAL ---------- */
let activeGameCleanup = null;

function closeModal(m) {
  if (activeGameCleanup) {
    activeGameCleanup();
    activeGameCleanup = null;
  }
  m.remove();
  stopCelebration();
}

function modal(h, special = '') {
  const m = document.createElement('div');
  m.className = `modal ${special}`;
  m.innerHTML = `
    <div class="card modal-content">
      ${h}
      <br>
      <button class="btn" data-close>close</button>
    </div>
  `;

  m.querySelector('[data-close]').onclick = () => closeModal(m);
  m.onclick = e => {
    if (e.target === m) closeModal(m);
  };

  document.body.append(m);

  if (special.includes('celebration') || special.includes('grand')) {
    celebrate(special.includes('grand'));
  }

  return m;
}

/* ---------- AWARD REVEAL SEQUENCE ---------- */
let awardReveal = null;

function awardSequence(id) {
  awardReveal = {
    queue: AWARDS.filter(a => a.mission === id),
    index: 0,
    mission: id
  };

  revealNextAward();
}

function revealNextAward() {
  const state = awardReveal;
  if (!state) return;

  if (state.index < state.queue.length) {
    const a = state.queue[state.index++];

    if (!S.earnedAwards.includes(a.title)) {
      S.earnedAwards.push(a.title);
      save();
    }

    const finalMissionAward = state.index === state.queue.length;

    modal(`
      <div class="award-reveal">
        <div class="spotlight-beam"></div>
        <div class="medal">${ic(a.icon)}</div>
        <p class="mono gold">award unlocked · ${state.index}/${state.queue.length}</p>
        <h2>${safe(a.title)}</h2>
        <p>${safe(a.desc)}</p>
        <p class="dim">${safe(a.rarity)} edition</p>
        <div class="award-flip-preview">✦</div>
        <button class="btn" onclick="this.closest('.modal').querySelector('[data-close]').remove();this.closest('.modal').remove();revealNextAward()">
          ${finalMissionAward ? 'collect mission rewards' : 'reveal next award'}
        </button>
      </div>
    `, 'celebration award-celebration');

    return;
  }

  const queue = state.queue;
  const missionId = state.mission;
  awardReveal = null;

  checkLegendary();

  modal(`
    <p class="mono gold">mission rewards collected</p>
    <h2>your awards</h2>
    <div class="grid">
      ${queue.map(a => `
        <div class="badge ${a.rarity}">
          <div class="medal">${ic(a.icon)}</div>
          <b>${safe(a.title)}</b>
          <p class="dim">${safe(a.desc)}</p>
        </div>
      `).join('')}
    </div>
    <button class="btn" onclick="this.closest('.modal').remove();openMissionLetter('${missionId}')">continue to letter</button>
  `, 'celebration');
}

function openMissionLetter(id) {
  const index = LETTERS.findIndex(l => l.m === id);
  nav('letters');

  if (index >= 0) {
    setTimeout(() => letter(index), 200);
  }
}

/* ---------- MISSION COMPLETION ---------- */
function complete(id) {
  if (S.done.includes(id)) return;

  const m = MISSIONS.find(x => x.id === id);
  if (!m) return;

  S.done.push(id);
  S.xp += m.xp;
  save();

  toast(`✔ mission complete<br>${m.t} · +${m.xp} xp`);
  drawNav();
  awardSequence(id);
}

function finishMission(id) {
  if (S.done.includes(id)) {
    toast('mission already completed');
    return;
  }

  complete(id);
}

/* ---------- GAME UTILITIES ---------- */
function gameTimer(seconds, update, expired) {
  let remaining = seconds;

  update(remaining);

  const timer = setInterval(() => {
    remaining--;
    update(remaining);

    if (remaining <= 0) {
      clearInterval(timer);
      expired();
    }
  }, 1000);

  return () => clearInterval(timer);
}

/* ---------- MISSION 01: GARDEN OF HEARTS ---------- */
function startHearts() {
  if (S.done.includes('m1')) return toast('mission already completed');

  const heartLocations = new Set();

  while (heartLocations.size < 8) {
    heartLocations.add(Math.floor(Math.random() * 24));
  }

  let found = 0;
  let seconds = 25;
  let ended = false;

  const decorations = ['🌿', '🌸', '🍄', '🌳', '🪻', '🌷', '🍃', '🌼'];

  const m = modal(`
    <div class="garden-game">
      <p class="mono gold">mission 01 · garden of hearts</p>
      <h2>the hidden garden</h2>
      <p class="dim">explore the garden. some spots hide hearts, others are decoys.</p>
      <div class="game-hud">
        <span id="heartProgress">♥ 0 / 8 found</span>
        <span id="heartTime">⏱ 25s</span>
      </div>
      <div class="garden-map" id="gardenMap">
        ${Array.from({ length: 24 }, (_, i) => `
          <button class="garden-spot" data-garden="${i}">
            <span class="garden-deco">${decorations[i % decorations.length]}</span>
            <span class="garden-cover">?</span>
          </button>
        `).join('')}
      </div>
      <p class="dim">look carefully. every corner could hide something.</p>
    </div>
  `, 'game-modal');

  const progress = m.querySelector('#heartProgress');
  const time = m.querySelector('#heartTime');

  function endGame(won) {
    if (ended) return;
    ended = true;
    clearTimer();
    activeGameCleanup = null;
    m.remove();

    if (won) {
      finishMission('m1');
    } else {
      toast('the garden timer ran out. try again!');
    }
  }

  const clearTimer = gameTimer(25, s => {
    seconds = s;
    time.textContent = `⏱ ${s}s`;
  }, () => endGame(false));

  activeGameCleanup = () => {
    ended = true;
    clearTimer();
  };

  m.querySelectorAll('[data-garden]').forEach(btn => {
    btn.onclick = () => {
      if (ended || btn.disabled) return;

      const index = Number(btn.dataset.garden);
      btn.disabled = true;
      btn.classList.add('searched');

      if (heartLocations.has(index)) {
        found++;
        btn.innerHTML = '<span class="found-heart">♥</span>';
        btn.classList.add('heart-found');
        progress.textContent = `♥ ${found} / 8 found`;

        if (found === 8) endGame(true);
      } else {
        btn.innerHTML = '<span class="found-decoy">✧</span>';
        btn.classList.add('decoy-found');
      }
    };
  });
}

/* ---------- MISSION 02: VALORANT RANGE ---------- */
function startTargets() {
  if (!S.done.includes('m1')) return toast('🔒 complete mission 01 first.');
  if (S.done.includes('m2')) return toast('mission already completed');

  let hits = 0;
  let seconds = 30;
  let ended = false;
  let mover = null;

  const m = modal(`
    <div class="valorant-game">
      <p class="mono gold">mission 02 · valorant training range</p>
      <h2>flick. aim. fire.</h2>
      <p class="dim">hit 8 targets before the timer runs out. targets move around the range.</p>
      <div class="game-hud">
        <span id="targetProgress">◎ 0 / 8 hits</span>
        <span id="targetTime">⏱ 30s</span>
      </div>
      <div class="valorant-arena" id="targetArena">
        <div class="range-lines"></div>
        <div class="range-label">TRAINING RANGE · 01</div>
        <div class="target-spawn" id="movingTarget">◎</div>
        <div class="crosshair">+</div>
      </div>
      <p class="dim">targets won't stay still. keep your aim ready.</p>
    </div>
  `, 'game-modal');

  const arena = m.querySelector('#targetArena');
  const target = m.querySelector('#movingTarget');
  const progress = m.querySelector('#targetProgress');
  const time = m.querySelector('#targetTime');

  function moveTarget() {
    if (ended) return;

    const maxX = Math.max(0, arena.clientWidth - 58);
    const maxY = Math.max(0, arena.clientHeight - 85);

    target.style.left = (Math.random() * maxX) + 'px';
    target.style.top = (55 + Math.random() * maxY) + 'px';
    target.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
  }

  function endGame(won) {
    if (ended) return;
    ended = true;
    clearInterval(mover);
    clearTimer();
    activeGameCleanup = null;
    m.remove();

    if (won) {
      finishMission('m2');
    } else {
      toast('range closed. try the training again!');
    }
  }

  const clearTimer = gameTimer(30, s => {
    seconds = s;
    time.textContent = `⏱ ${s}s`;
  }, () => endGame(false));

  moveTarget();
  mover = setInterval(moveTarget, 850);

  activeGameCleanup = () => {
    ended = true;
    clearInterval(mover);
    clearTimer();
  };

  target.onclick = () => {
    if (ended) return;

    hits++;
    progress.textContent = `◎ ${hits} / 8 hits`;
    target.classList.add('target-hit');

    setTimeout(() => target.classList.remove('target-hit'), 160);

    if (hits >= 8) {
      endGame(true);
    } else {
      moveTarget();
    }
  };
}

/* ---------- MISSION 03: MINECRAFT CRAFTING ---------- */
function startCrafting() {
  if (!S.done.includes('m2')) return toast('🔒 complete mission 02 first.');
  if (S.done.includes('m3')) return toast('mission already completed');

  const questions = [
    {
      q: 'craft a crafting table',
      recipe: '4 wooden planks',
      options: ['2 wooden planks', '4 wooden planks', '4 sticks', '1 log and 2 sticks'],
      answer: 1
    },
    {
      q: 'craft a torch',
      recipe: 'coal above a stick',
      options: ['coal above a stick', 'two sticks', 'wood above coal', 'coal beside a plank'],
      answer: 0
    },
    {
      q: 'craft a chest',
      recipe: '8 wooden planks',
      options: ['4 planks', '6 planks', '8 planks', '9 planks'],
      answer: 2
    }
  ];

  let index = 0;

  function showQuestion() {
    if (index >= questions.length) {
      finishMission('m3');
      return;
    }

    const q = questions[index];

    const m = modal(`
      <div class="crafting-game">
        <p class="mono gold">mission 03 · minecraft crafting table</p>
        <h2>recipe ${index + 1}/3</h2>
        <div class="crafting-table">
          <div class="craft-grid">
            ${Array.from({ length: 9 }, (_, i) =>
              `<div class="craft-slot">${i < index + 1 ? '▧' : '+'}</div>`
            ).join('')}
          </div>
          <div class="craft-arrow">➜</div>
          <div class="craft-result">?</div>
        </div>
        <h3>${q.q}</h3>
        <p class="dim">select the correct recipe.</p>
        ${q.options.map((o, i) =>
          `<button class="game-option" data-craft="${i}">${o}</button>`
        ).join('')}
      </div>
    `, 'game-modal');

    m.querySelectorAll('[data-craft]').forEach(btn => {
      btn.onclick = () => {
        const choice = Number(btn.dataset.craft);

        if (choice === q.answer) {
          btn.classList.add('good');
          toast('✔ recipe crafted!');
          m.remove();
          index++;
          setTimeout(showQuestion, 350);
        } else {
          btn.classList.add('bad');
          toast('wrong recipe. try another combination.');
        }
      };
    });
  }

  showQuestion();
}

/* ---------- MISSION 04: MEMORY GAME ---------- */
function startMemory() {
  if (!S.done.includes('m3')) return toast('🔒 complete mission 03 first.');
  if (S.done.includes('m4')) return toast('mission already completed');

  const symbols = ['♥', '★', '◆', '☾', '✿', '♛'];
  const deck = [...symbols, ...symbols].sort(() => Math.random() - .5);

  let first = null;
  let lock = false;
  let matched = 0;

  const m = modal(`
    <div class="memory-game">
      <p class="mono gold">mission 04 · memory.exe</p>
      <h2>remember the pattern</h2>
      <p class="dim">match all six pairs. take your time.</p>
      <div class="game-hud">
        <span id="memoryProgress">matched: 0 / 6</span>
        <span>12 cards</span>
      </div>
      <div class="memory-grid" id="memoryGrid">
        ${deck.map((s, i) => `
          <button class="memory-card" data-memory="${i}" data-symbol="${s}">
            <span>✦</span>
          </button>
        `).join('')}
      </div>
    </div>
  `, 'game-modal');

  const progress = m.querySelector('#memoryProgress');

  m.querySelectorAll('[data-memory]').forEach(btn => {
    btn.onclick = () => {
      if (lock || btn.disabled || btn === first) return;

      btn.textContent = btn.dataset.symbol;
      btn.classList.add('revealed');

      if (!first) {
        first = btn;
        return;
      }

      if (first.dataset.symbol === btn.dataset.symbol) {
        first.disabled = true;
        btn.disabled = true;
        first.classList.add('matched');
        btn.classList.add('matched');
        first = null;
        matched++;

        progress.textContent = `matched: ${matched} / 6`;

        if (matched === 6) {
          m.remove();
          finishMission('m4');
        }
      } else {
        lock = true;
        const previous = first;
        first = null;

        setTimeout(() => {
          previous.textContent = '✦';
          btn.textContent = '✦';
          previous.classList.remove('revealed');
          btn.classList.remove('revealed');
          lock = false;
        }, 750);
      }
    };
  });
}

/* ---------- MISSION BOARD ---------- */
function mission(i) {
  const m = MISSIONS[i];
  if (!has(m.req)) return toast('🔒 finish the previous mission first.');

  if (S.done.includes(m.id)) {
    return modal(`
      <p class="mono gold">mission 0${i + 1}</p>
      <h3>${m.t}</h3>
      <p class="dim">already completed. your rewards are in the collection.</p>
      <button class="btn" onclick="this.closest('.modal').remove();nav('ach')">view collection</button>
    `);
  }

  const starts = ['startHearts', 'startTargets', 'startCrafting', 'startMemory'];

  modal(`
    <p class="mono gold">mission 0${i + 1}</p>
    <h3>${m.t}</h3>
    <p class="dim">objective: ${m.d}</p>
    <p class="gold">reward: +${m.xp} xp</p>
    <button class="btn" onclick="this.closest('.modal').remove();${starts[i]}()">start mission</button>
  `);
}

/* ---------- QUIZ ---------- */
function startQuiz() {
  let i = 0;
  let score = 0;

  function showQuestion() {
    if (i >= QUIZ.length) {
      S.quizDone = true;
      S.quizScore = score;
      save();

      V(head('quiz complete', 'results') + `
        <div class="card">
          <div class="big">${score}/${QUIZ.length}</div>
          <h3>${score === QUIZ.length
            ? 'perfect. you know your girl.'
            : score >= QUIZ.length * .6
              ? 'solid. you know your stuff.'
              : 'revision required, player.'}</h3>
          <p class="dim">quiz completed. your score has been saved.</p>
          <button class="btn" onclick="checkLegendary();nav('ach')">view collection</button>
        </div>
      `);

      checkLegendary();
      return;
    }

    const [question, options, answer] = QUIZ[i];

    V(head('relationship quiz', `question ${i + 1} / ${QUIZ.length}`) +
      bar(i / QUIZ.length * 100) +
      `<div class="card">
        <h3>${question}</h3>
        ${options.map((x, k) =>
          `<button class="opt" data-k="${k}">${safe(x)}</button>`
        ).join('')}
      </div>`);

    grow();

    document.querySelectorAll('.opt').forEach(b => {
      b.onclick = () => {
        const k = Number(b.dataset.k);
        const all = document.querySelectorAll('.opt');

        all.forEach(x => x.disabled = true);

        if (k === answer) {
          score++;
          b.classList.add('good');
          toast('✔ correct');
        } else {
          b.classList.add('bad');
          all[answer].classList.add('good');
          toast('✖ not quite');
        }

        setTimeout(() => {
          i++;
          showQuestion();
        }, 850);
      };
    });
  }

  showQuestion();
}
/* ---------- MUSIC ---------- */
let started = false;
let noFile = false;
let told = false;
let ac = null;
let master = null;
let padTimer = null;
let ci = 0;

const bgm = $('#bgm');
bgm.volume = .6;
bgm.addEventListener('error', () => { noFile = true; });

const CH = [
  [220, 261.6, 329.6],
  [174.6, 220, 261.6],
  [261.6, 329.6, 392],
  [196, 246.9, 293.7]
];

function chord() {
  const t = ac.currentTime;

  CH[ci++ % 4].forEach(f => {
    const o = ac.createOscillator();
    const g = ac.createGain();

    o.type = 'triangle';
    o.frequency.value = f;

    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.5, t + 1.5);
    g.gain.linearRampToValueAtTime(0, t + 4.5);

    o.connect(g);
    g.connect(master);

    o.start(t);
    o.stop(t + 4.6);
  });
}

function synth(on) {
  if (on && !ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();

    master = ac.createGain();
    master.gain.value = .14;

    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 900;

    master.connect(f);
    f.connect(ac.destination);
  }

  if (!ac) return;

  if (on) {
    ac.resume();

    if (!padTimer) {
      chord();
      padTimer = setInterval(chord, 4000);
    }

    if (!told) {
      told = true;
      toast('playing built-in music. add your song at assets/background-music.mp3 to replace it');
    }
  } else {
    clearInterval(padTimer);
    padTimer = null;
    ac.suspend();
  }
}

function music() {
  const go = S.music && started;

  if (noFile) {
    bgm.pause();
    synth(go);
  } else if (go) {
    bgm.play().catch(() => {
      noFile = true;
      synth(true);
    });
  } else {
    bgm.pause();
  }

  $('#musicBtn').classList.toggle('on', go);
  $('#musicLbl').textContent = go ? 'music on' : 'music off';
}

function toggleMusic() {
  const was = S.music && started;

  started = true;
  S.music = !was;

  save();
  music();
}

/* ---------- AMBIENT BACKGROUND ---------- */
for (let i = 0; i < 14; i++) {
  const h = document.createElement('span');

  h.className = 'heart';
  h.textContent = '♥';

  h.style.cssText = `
    left:${Math.random() * 100}%;
    font-size:${12 + Math.random() * 20}px;
    animation-duration:${12 + Math.random() * 14}s;
    animation-delay:${-Math.random() * 20}s
  `;

  $('#fx').append(h);
}

for (let i = 0; i < 22; i++) {
  const s = document.createElement('span');

  s.className = 'spark';

  s.style.cssText = `
    left:${Math.random() * 100}%;
    top:${Math.random() * 100}%;
    animation-delay:${Math.random() * 3}s
  `;

  $('#fx').append(s);
}

/* ---------- WELCOME ---------- */
const greet = () => {
  const h = new Date().getHours();

  return h < 12
    ? 'good morning'
    : h < 18
      ? 'good afternoon'
      : 'good evening';
};

$('#welcome').textContent =
  `${greet()}, ${N.him}. something was made for you, by ${N.her}.`;

$('#pv').dataset.w = pct();

setTimeout(() => {
  $('#pv').style.width = pct() + '%';
}, 300);

music();

function enter() {
  started = true;

  $('#intro').classList.remove('active');
  $('#shell').classList.add('active');

  music();
  drawNav();
  nav('lobby');
}

/* ---------- LETTER UNLOCK REQUIREMENTS ---------- */
function regularLettersOpened() {
  return LETTERS.every((l, i) =>
    S.done.includes(l.m) && S.openedLetters.includes(i)
  );
}

function regularAwardsCollected() {
  return AWARDS
    .filter(a => a.mission !== 'all')
    .every(a => S.earnedAwards.includes(a.title));
}

function legendaryReady() {
  return (
    allDone() &&
    regularLettersOpened() &&
    S.quizDone &&
    regularAwardsCollected()
  );
}

/* ---------- LETTER CELEBRATIONS ---------- */
function letter(i) {
  const l = LETTERS[i];

  if (!l || !S.done.includes(l.m)) {
    return toast('🔒 this letter is still sealed.');
  }

  const firstOpening = !S.openedLetters.includes(i);

  if (firstOpening) {
    S.openedLetters.push(i);
    save();
  }

  const m = modal(`
    <div class="letter-reveal">
      <div class="letter-envelope">✉</div>
      <p class="mono gold">${firstOpening ? 'new letter unlocked' : 'letter vault · reopened'}</p>
      <h2>${safe(l.t)}</h2>
      <div class="letter-paper">
        <p style="white-space:pre-wrap">${safe(l.body)}</p>
      </div>
      <button class="btn" onclick="this.closest('.modal').remove();checkLegendary()">
        ${firstOpening ? 'keep this letter' : 'close letter'}
      </button>
    </div>
  `, firstOpening ? 'celebration letter-celebration' : 'letter-modal');

  const close = m.querySelector('[data-close]');
  if (close) close.remove();
}

function legendaryLetter() {
  if (!legendaryReady() || !S.earnedAwards.includes('best boyfriend of the year')) {
    return toast('🔒 the legendary letter is not ready yet.');
  }

  showLegendaryLetterAfterAward();
}

function showLegendaryLetterAfterAward() {
  if (!legendaryReady()) return;

  S.legendaryLetterOpened = true;
  save();

  const m = modal(`
    <div class="legendary-letter">
      <div class="grand-envelope">✉</div>
      <p class="mono gold">legendary correspondence · 2027</p>
      <h1>best boyfriend of the year</h1>
      <div class="letter-paper legendary-paper">
        <p style="white-space:pre-wrap">${safe(CONFIG.finalMessage)}</p>
      </div>
      <p class="gold">the final letter. saved forever.</p>
      <button class="btn" onclick="this.closest('.modal').remove();nav('ach')">
        return to collection
      </button>
    </div>
  `, 'grand-celebration legendary-letter-modal');

  const close = m.querySelector('[data-close]');
  if (close) close.remove();
}

/* ---------- LEGENDARY UNLOCK ---------- */
function checkLegendary() {
  if (!legendaryReady()) return false;

  const finalAward = AWARDS.find(a => a.mission === 'all');

  if (!finalAward) return false;

  if (!S.earnedAwards.includes(finalAward.title)) {
    S.earnedAwards.push(finalAward.title);
    S.legendaryShown = true;
    save();

    const m = modal(`
      <div class="legendary-reveal">
        <div class="grand-spotlight"></div>
        <div class="grand-medal">${ic('trophy')}</div>
        <p class="mono gold">the final achievement</p>
        <h1>best boyfriend of the year</h1>
        <p class="quote">one player. one trophy. no competition.</p>
        <p class="dim">you completed the entire expansion pack.</p>
        <button class="btn" onclick="this.closest('.modal').remove();showLegendaryLetterAfterAward()">
          reveal your final letter
        </button>
      </div>
    `, 'grand-celebration legendary-award-modal');

    const close = m.querySelector('[data-close]');
    if (close) close.remove();

    return true;
  }

  return false;
}

/* ---------- AWARD COLLECTION ---------- */
function awardDetail(i) {
  const a = AWARDS[i];

  if (!a || !awardOn(a)) {
    return toast('🔒 this award has not been collected yet.');
  }

  const legendary = a.rarity === 'legendary';

  modal(`
    <div class="award-detail ${legendary ? 'legendary-detail' : ''}">
      <div class="medal">${ic(a.icon)}</div>
      <p class="mono gold">${safe(a.rarity)} award</p>
      <h2>${safe(a.title)}</h2>
      <p>${safe(a.desc)}</p>
      <p class="dim">collected and saved in your awards shelf.</p>
    </div>
  `, legendary ? 'grand-celebration' : 'celebration');
}

/* ---------- VIEWS ---------- */
const VIEWS = {

  /* LOBBY */
  lobby() {
    V(head('command lobby', 'welcome back') + `
      <div class="two">
        <div class="card span2">
          <div class="mono rose" id="clock"></div>
          <h2>${greet()}, ${N.him}.</h2>
          <p class="dim">
            level ${level()} · ${S.xp} xp ·
            ${S.done.length}/${MISSIONS.length} missions
          </p>
          ${bar(pct())}
          ${legendaryReady()
            ? '<button class="btn" onclick="finale()">open final sequence</button>'
            : ''}
          <button class="btn sm" onclick="restart()">restart game</button>
        </div>

        <div class="card click" onclick="nav('missions')">
          <b class="t">next objective</b>
          ${(MISSIONS.find(m => !S.done.includes(m.id)) || {
            t: 'all missions cleared!'
          }).t}
        </div>

        <div class="card">
          <b class="t">duo status</b>
          ${N.him} + ${N.her} = <span class="gold">permanent</span>
        </div>

        <div class="card click" onclick="nav('profile')">
          <b class="t">player 01</b>
          ${N.him} // ${N.tag}
        </div>

        <div class="card">
          <b class="t">player 02 · creator</b>
          ${N.her}
        </div>

        <div class="card click" onclick="nav('quiz')">
          <b class="t">relationship quiz</b>
          ${S.quizDone
            ? 'completed · ' + S.quizScore + '/' + QUIZ.length
            : 'not attempted yet'}
        </div>

        <div class="card click" onclick="nav('ach')">
          <b class="t">your collection</b>
          ${S.earnedAwards.length} awards collected ·
          ${S.openedLetters.length}/4 letters opened
        </div>
      </div>
    `);

    const c = () => {
      if ($('#clock')) {
        $('#clock').textContent =
          'local time // ' + new Date().toLocaleTimeString().toLowerCase();
      }
    };

    c();

    const t = setInterval(() => {
      if ($('#clock')) c();
      else clearInterval(t);
    }, 1000);
  },

  /* PLAYER PROFILE */
  profile() {
    V(head('player identity card', 'player 01') + `
      <div class="two">
        <div class="card">
          <div class="avatar">${ic('user')}</div>
          <h2>${N.him}</h2>
          <p class="gold">gamer tag: ${N.tag}</p>
          <p class="dim">agent: ${PR.agent} · weapon: ${PR.weapon}</p>
          <br>
          ${PR.traits.map((t, i) => stat('traits', i, t)).join('')}
        </div>

        <div class="card">
          <b class="t">favourite games</b>
          ${PR.games}
        </div>
      </div>

      <h3 style="margin:22px 0 10px">special abilities</h3>
      <div class="grid">
        ${PR.abilities.map((a, i) => itemCard('abilities', i, a)).join('')}
      </div>

      <h3 style="margin:22px 0 10px">weaknesses</h3>
      <div class="grid">
        ${PR.weaknesses.map((a, i) => itemCard('weaknesses', i, a)).join('')}
      </div>
    `);
  },

  /* MISSIONS */
  missions() {
    V(head('game missions', 'mission board') + bar(pct()) +
      `<div class="grid">` +
      MISSIONS.map((m, i) => {
        const d = S.done.includes(m.id);
        const ok = has(m.req);

        return `
          <div class="card click ${ok ? '' : 'locked'}"
            onclick="mission(${i})">
            <b class="t">
              mission 0${i + 1} ·
              ${d ? 'complete' : ok ? 'unlocked' : 'locked'}
            </b>
            <h3>${m.t}</h3>
            <p class="dim">${m.d}</p>
            <p class="gold">+${m.xp} xp</p>
            ${d ? '<p class="gold">✓ completed</p>' : ''}
          </div>
        `;
      }).join('') +
      `</div>`);
  },

  /* ANNUAL REVIEW */
  almanac() {
    V(head('an extremely biased annual performance review', 'classified evaluation') + `
      <p class="mono dim">
        employee: ${N.him} · reviewer: ${N.her}
      </p>
      <br>

      <div class="grid">
        <div class="card">
          <b class="t">green flags</b>
          "everything that doesn't involve a girl."
        </div>

        <div class="card">
          <b class="t">red flags</b>
          sleeps too much.
        </div>

        <div class="card">
          <b class="t">ongoing complaints</b>
          excessive sleeping. ragebaiting me.
        </div>

        <div class="card">
          <b class="t">makes me happy</b>
          kisses me through his cam.
        </div>

        <div class="card">
          <b class="t">he doesn't realise</b>
          "he's too lovable."
        </div>

        <div class="card">
          <b class="t">he always says</b>
          "i love you."
        </div>

        <div class="card">
          <b class="t">most attractive quality</b>
          his voice.
        </div>

        <div class="constant">
          "he's always been constant."
        </div>

        <div class="card">
          <b class="t">final verdict</b>
          promoted. (please sleep less.)
        </div>
      </div>
    `);
  },

  /* DUO STATS */
  stats() {
    const R = [
      ['competitive mode', `${N.him} wins`],
      ['drama department', N.her],
      ['first to get annoyed', N.her],
      ['first to apologise', N.him],
      ['falling asleep mid-call', N.him],
      ['argument victory rate', `${N.him} (logic diff)`],
      ['who starts conversations', 'both']
    ];

    V(head('two players. one team.', 'duo performance report') + `
      <div class="grid">
        <div class="card">
          <div class="big">~2 hrs</div>
          call time… it depends
        </div>

        <div class="card">
          <div class="big">uncountable</div>
          silly arguments
        </div>

        <div class="card">
          <div class="big">4</div>
          game types: roblox, valorant, minecraft, web games
        </div>
      </div>

      <br>

      <div class="card">
        <b class="t">match history // ${N.him} vs ${N.her}</b>
        ${R.map(r => `
          <div class="row">
            <span class="dim">${r[0]}</span>
            <span>▸</span>
            <span class="win">${r[1]}</span>
          </div>
        `).join('')}
      </div>
    `);
  },

  /* QUIZ */
  quiz() {
    V(head('relationship quiz', 'how well do you know us?') + `
      <div class="card">
        <p class="dim">
          fourteen questions. one very important relationship.
        </p>

        <p class="gold">
          ${S.quizDone
            ? `previous attempt: ${S.quizScore}/${QUIZ.length}`
            : 'your answers will be saved when you finish.'}
        </p>

        <button class="btn" onclick="startQuiz()">
          ${S.quizDone ? 'play again' : 'start quiz'}
        </button>
      </div>
    `);
  },

  /* LETTER VAULT */
  letters() {
    const cards = LETTERS.map((l, i) => {
      const unlocked = S.done.includes(l.m);
      const opened = S.openedLetters.includes(i);

      return `
        <div class="letter-card ${unlocked ? 'click' : 'locked'}"
          ${unlocked ? `onclick="letter(${i})"` : ''}>
          <div class="letter-icon">${opened ? '✉' : unlocked ? '✧' : '🔒'}</div>
          <b class="t">${safe(l.t)}</b>
          <p class="dim">
            ${opened ? 'opened · tap to read again'
              : unlocked ? 'unlocked · tap to open'
              : 'sealed'}
          </p>
        </div>
      `;
    }).join('');

    const finalReady = legendaryReady() &&
      S.earnedAwards.includes('best boyfriend of the year');

    V(head('letter vault', 'classified correspondence') + `
      <p class="dim">
        some things are worth opening slowly.
      </p>

      <div class="grid">
        ${cards}

        <div class="letter-card legendary-letter-card
          ${finalReady ? 'click' : 'locked'}"
          ${finalReady ? 'onclick="legendaryLetter()"' : ''}>
          <div class="letter-icon">♛</div>
          <b class="t">best boyfriend of the year</b>
          <p class="dim">
            ${S.legendaryLetterOpened
              ? 'legendary letter · reopen'
              : finalReady ? 'legendary letter · open'
              : '🔒 sealed'}
          </p>
        </div>
      </div>
    `);
  },

  /* AWARDS + LETTER COLLECTION */
  ach() {
    const regular = AWARDS.filter(a => a.mission !== 'all');
    const final = AWARDS.filter(a => a.mission === 'all');

    const awardCard = a => {
      const on = awardOn(a);
      const i = AWARDS.indexOf(a);

      if (!on) {
        return `
          <div class="award-collection-card locked">
            <div class="medal">🔒</div>
            <b class="t">${safe(a.title)}</b>
            <p class="req">not collected yet</p>
          </div>
        `;
      }

      return `
        <div class="award-collection-card earned ${a.rarity}"
          onclick="awardDetail(${i})">
          <div class="award-flip-inner">
            <div class="award-front">
              <div class="medal">${ic(a.icon)}</div>
              <b class="t">${safe(a.title)}</b>
              <p class="req">tap to flip · ${safe(a.rarity)}</p>
            </div>
            <div class="award-back">
              <div class="medal">${ic(a.icon)}</div>
              <b>${safe(a.title)}</b>
              <p>${safe(a.desc)}</p>
              <span class="req">✓ collected</span>
            </div>
          </div>
        </div>
      `;
    };

    const lettersCollected = LETTERS.map((l, i) => {
      const opened = S.openedLetters.includes(i);

      if (!opened) return '';

      return `
        <div class="letter-card click collected-letter"
          onclick="letter(${i})">
          <div class="letter-icon">✉</div>
          <b class="t">${safe(l.t)}</b>
          <p class="dim">collected · tap to reread</p>
        </div>
      `;
    }).join('');

    const finalLetter = S.legendaryLetterOpened
      ? `
        <div class="letter-card legendary-letter-card click"
          onclick="legendaryLetter()">
          <div class="letter-icon">♛</div>
          <b class="t">best boyfriend of the year</b>
          <p class="dim">legendary letter · collected</p>
        </div>
      `
      : '';

    V(head('collection', 'your unlocked rewards') + `
      <h3 style="margin:18px 0 10px">awards shelf</h3>

      <p class="dim">
        ${S.earnedAwards.filter(t =>
          regular.some(a => a.title === t)
        ).length}/${regular.length} regular awards collected
      </p>

      <div class="grid">
        ${regular.map(awardCard).join('')}
      </div>

      <h3 style="margin:24px 0 10px">legendary award</h3>

      <div class="grid">
        ${final.map(awardCard).join('')}
      </div>

      <h3 style="margin:24px 0 10px">letters shelf</h3>

      <p class="dim">
        ${S.openedLetters.filter(i => i < 4).length}/4 regular letters opened
      </p>

      <div class="grid">
        ${lettersCollected}
        ${finalLetter}
      </div>

      <br>

      <div class="card">
        <b class="t">final unlock requirements</b>
        <p>${allDone() ? '✓' : '○'} all four missions completed</p>
        <p>${regularLettersOpened() ? '✓' : '○'} all four regular letters opened</p>
        <p>${S.quizDone ? '✓' : '○'} relationship quiz completed</p>
        <p>${regularAwardsCollected() ? '✓' : '○'} all regular awards collected</p>

        <button class="btn" onclick="checkLegendary();nav('ach')">
          check final unlock
        </button>
      </div>
    `);
  }
};

/* ---------- FINALE ---------- */
function finale() {
  if (!legendaryReady()) {
    return toast('complete every final requirement first.');
  }

  if (!S.earnedAwards.includes('best boyfriend of the year')) {
    checkLegendary();
    return;
  }

  V(`
    <div class="finale-screen">
      <p class="mono gold">all missions cleared</p>
      <h1>campaign completed.</h1>
      <p class="quote">
        some expansions don't need a sequel.
        they just need the right player.
      </p>

      <div class="grand-medal">${ic('trophy')}</div>

      <h2>best boyfriend of the year</h2>

      <p style="margin:22px 0;white-space:pre-wrap">
        ${safe(CONFIG.finalMessage)}
      </p>

      <p class="gold">
        happy new year, ${N.him}. — ${N.her}
      </p>

      <button class="btn" onclick="nav('ach')">
        return to collection
      </button>
    </div>
  `);

  celebrate(true);
}

/* ---------- RESTART ---------- */
function restart() {
  modal(`<h3>restart the game?</h3><p class="dim">all xp, missions and found secrets reset, so you can play again from the beginning.</p><button class="btn" onclick="doRestart()">yes, restart</button> `);
}
function doRestart() { S = { xp: 0, done: [], found: [], music: S.music }; save(); location.reload(); }