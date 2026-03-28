// ─────────────────────────────────────────────
// COSTANTI
// ─────────────────────────────────────────────
const REQUIRED_STREAK   = 5;   // quiz perfetti consecutivi per sbloccare
const QUESTIONS_PER_RUN = 10;  // domande per ogni quiz

// ─────────────────────────────────────────────
// STATE  (synced with server via API)
// ─────────────────────────────────────────────
const S = {
  xp: 0,
  streak: 0,
  progress: {
    dotcom:  { perfectStreak: 0, usedInSeq: [] },
    expert:  { perfectStreak: 0, usedInSeq: [] },
    traffic: { perfectStreak: 0, usedInSeq: [] },
  },
};

// Quiz session (non persistita)
let Q = { moduleId: null, questions: [], idx: 0, score: 0, answered: false };

function save() {
  // Fire-and-forget: persist to server
  if (typeof apiFetch === 'function') {
    apiFetch('/api/progress', {
      method: 'POST',
      body: JSON.stringify({ xp: S.xp, streak: S.streak, progress: S.progress }),
    }).catch(() => {});
  }
}

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Seleziona QUESTIONS_PER_RUN domande dal pool del modulo
// evitando ripetizioni rispetto a usedInSeq (finché il pool lo permette)
function pickQuestions(moduleId) {
  const pool     = QUIZ_DATA[moduleId];
  const allIdx   = pool.map((_, i) => i);
  const prog     = S.progress[moduleId];
  const used     = prog.usedInSeq;

  // Domande non ancora usate nella sequenza corrente
  const available = allIdx.filter(i => !used.includes(i));

  let selected;
  if (available.length >= QUESTIONS_PER_RUN) {
    // Abbastanza nuove → prendi solo da available
    selected = shuffle(available).slice(0, QUESTIONS_PER_RUN);
  } else {
    // Pool quasi esaurito: usa tutte le available + riempi dal pool completo (shuffled)
    // (per i quiz oltre il 2°, inevitabile qualche ripetizione — ma rimescolate)
    const extra   = shuffle(allIdx.filter(i => !available.includes(i)));
    const needed  = QUESTIONS_PER_RUN - available.length;
    selected = [...shuffle(available), ...extra.slice(0, needed)];
  }

  return selected.map(i => ({ ...pool[i], _poolIdx: i }));
}

// Sblocco: il modulo è unlocked se il suo prerequisito ha perfectStreak >= REQUIRED_STREAK
function isUnlocked(mod) {
  if (!mod.unlockReq) return true;                              // primo modulo sempre aperto
  return S.progress[mod.unlockReq].perfectStreak >= REQUIRED_STREAK;
}

function streakOf(id)     { return S.progress[id].perfectStreak; }
function xpForStreak(s)   { return s * 50; }    // 50 XP per ogni quiz perfetto nella sequenza
function levelLabel() {
  if (S.xp >= 3600) return 'Maestro';
  if (S.xp >= 2400) return 'Esperto';
  if (S.xp >= 1200) return 'Avanzato';
  if (S.xp >= 600)  return 'Intermedio';
  if (S.xp >= 200)  return 'Base';
  return 'Apprendista';
}
function levelNum() { return Math.max(1, Math.floor(S.xp / 300) + 1); }

// ─────────────────────────────────────────────
// XP + TOAST
// ─────────────────────────────────────────────
function addXP(n) {
  S.xp += n;
  save();
  refreshXPDisplay();
}

function refreshXPDisplay() {
  const el = document.getElementById('xp-display');
  if (el) el.textContent = `${S.xp} XP`;
}

let toastTid;
function toast(msg, sub) {
  const t  = document.getElementById('toast');
  const m  = document.getElementById('toast-msg');
  if (!t || !m) return;
  m.innerHTML = sub ? `${msg} <span class="opacity-60 font-normal">${sub}</span>` : msg;
  t.style.opacity = '1';
  t.style.transform = 'translateY(-8px)';
  clearTimeout(toastTid);
  toastTid = setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(0)';
  }, 3000);
}

// ─────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────
let currentPage = 'dashboard';

function navigate(page, extra) {
  currentPage = page;
  updateBottomNav(page);
  const app = document.getElementById('app');
  app.innerHTML = '';
  const map = {
    dashboard:    renderDashboard,
    'quiz-select':renderQuizSelect,
    'quiz-run':   (el) => renderQuizRun(el, extra),
    'quiz-result':(el) => renderQuizResult(el, extra),
    leaderboard:  renderLeaderboard,
    strategy:     renderStrategy,
  };
  (map[page] || renderDashboard)(app);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateBottomNav(page) {
  const map = { dashboard:'dashboard','quiz-select':'quiz','quiz-run':'quiz','quiz-result':'quiz',leaderboard:'leaderboard',strategy:'strategy' };
  const active = map[page] || page;
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const on = btn.dataset.nav === active;
    btn.classList.toggle('text-[#FE582C]', on);
    btn.classList.toggle('bg-[#FE582C]/10', on);
    btn.classList.toggle('text-on-surface/50', !on);
  });
}

// ─────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────
function renderDashboard(el) {
  const pct = Math.round((MODULES.filter(m => streakOf(m.id) >= REQUIRED_STREAK).length / 3) * 100);
  const lvl = levelNum();

  el.innerHTML = `
  <!-- Hero banner -->
  <section class="relative rounded-2xl overflow-hidden min-h-[320px] flex items-end p-8 md:p-10"
    style="background: linear-gradient(135deg,#130600 0%,#1c1b1b 60%,#131313 100%)">
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 right-0 w-80 h-80 bg-[#fe582c]/12 rounded-full blur-[90px]"></div>
      <div class="absolute bottom-0 left-0 w-64 h-64 bg-[#fe582c]/6 rounded-full blur-[80px]"></div>
      <!-- Decorative grid lines -->
      <svg class="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-width="1"/>
        </pattern></defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
      </svg>
    </div>
    <div class="relative z-10 flex flex-col md:flex-row md:items-end gap-8 w-full">
      <div class="flex-1 space-y-3">
        <div class="flex items-center gap-2">
          <span class="inline-flex items-center gap-1.5 bg-[#fe582c]/15 border border-[#fe582c]/25 rounded-full px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#fe582c] uppercase">
            <span class="w-1.5 h-1.5 rounded-full bg-[#fe582c] animate-pulse"></span>
            ${levelLabel().toUpperCase()}
          </span>
          <span class="text-[10px] text-on-surface-variant font-bold">LV.${lvl}</span>
        </div>
        <h2 class="font-headline font-extrabold text-5xl md:text-6xl xl:text-7xl tracking-tighter leading-[0.9]">
          DOMINA IL<br><span class="text-[#fe582c]">MERCATO.</span>
        </h2>
        <p class="text-on-surface-variant text-sm max-w-lg">
          ${pct < 100
            ? `Completa <strong class="text-on-surface">5 quiz perfetti</strong> consecutivi per sbloccare il modulo successivo.`
            : '🏆 Hai completato tutti i moduli — sei un <strong class="text-[#fe582c]">Funnel Hacker certificato!</strong>'}
        </p>
        <div class="pt-2 flex items-center gap-3 flex-wrap">
          <button onclick="navigate('quiz-select')"
            class="bg-gradient-to-br from-[#FFB4A2] to-[#FE582C] text-[#3c0800] px-7 py-3.5 rounded-xl font-headline font-extrabold text-sm uppercase tracking-wider flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-[#FE582C]/20">
            INIZIA QUIZ
            <span class="material-symbols-outlined icon-filled text-lg">bolt</span>
          </button>
          <button onclick="navigate('strategy')"
            class="border border-white/10 bg-white/[0.04] text-on-surface-variant px-6 py-3.5 rounded-xl font-label font-black text-[11px] uppercase tracking-wider flex items-center gap-2 hover:bg-white/[0.07] active:scale-95 transition-all">
            <span class="material-symbols-outlined text-base">menu_book</span>STUDIA
          </button>
        </div>
      </div>
      <!-- Progress ring + stats (desktop) -->
      <div class="hidden md:flex flex-col items-center gap-4 shrink-0">
        <div class="relative w-24 h-24">
          <svg class="w-full h-full -rotate-90" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="42" fill="transparent" stroke="rgba(255,255,255,0.06)" stroke-width="6"/>
            <circle cx="48" cy="48" r="42" fill="transparent" stroke="#fe582c" stroke-width="6"
              stroke-dasharray="264" stroke-dashoffset="${264 - (pct / 100) * 264}"
              stroke-linecap="round"/>
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="font-headline font-extrabold text-xl leading-none">${pct}%</span>
            <span class="text-[9px] text-on-surface-variant uppercase tracking-widest">done</span>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3 text-center">
          <div class="bg-white/[0.04] rounded-lg px-3 py-2">
            <p class="font-headline font-extrabold text-lg">${S.xp >= 1000 ? (S.xp/1000).toFixed(1)+'k' : S.xp}</p>
            <p class="text-[9px] text-on-surface-variant uppercase tracking-widest">XP</p>
          </div>
          <div class="bg-white/[0.04] rounded-lg px-3 py-2">
            <p class="font-headline font-extrabold text-lg">${MODULES.filter(m => streakOf(m.id) >= REQUIRED_STREAK).length}/3</p>
            <p class="text-[9px] text-on-surface-variant uppercase tracking-widest">Moduli</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Bento stats row -->
  <section class="grid grid-cols-2 md:grid-cols-4 gap-4">
    <!-- XP card -->
    <div class="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 flex flex-col gap-2">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">XP Totali</span>
        <span class="material-symbols-outlined icon-filled text-[#fe582c] text-lg">bolt</span>
      </div>
      <p class="font-headline font-extrabold text-3xl">${S.xp >= 1000 ? (S.xp/1000).toFixed(1)+'k' : S.xp}</p>
      <div class="h-1 w-full bg-surface-container-lowest rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-[#ffb4a2] to-[#fe582c] rounded-full" style="width:${Math.min(100, (S.xp / 3600) * 100).toFixed(0)}%"></div>
      </div>
      <p class="text-[10px] text-on-surface-variant">verso Maestro · 3600 XP</p>
    </div>

    <!-- Streak / quiz count -->
    <div class="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 flex flex-col gap-2">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Quiz Totali</span>
        <span class="material-symbols-outlined icon-filled text-[#fe582c] text-lg">local_fire_department</span>
      </div>
      <p class="font-headline font-extrabold text-3xl">${S.streak}</p>
      <div class="flex gap-1 mt-1">
        ${Array.from({length: 8}, (_, i) => `<div class="flex-1 h-1 rounded-full ${i < Math.min(S.streak, 8) ? 'bg-[#fe582c]' : 'bg-surface-container-lowest'}"></div>`).join('')}
      </div>
      <p class="text-[10px] text-on-surface-variant">quiz completati</p>
    </div>

    <!-- Best streak -->
    <div class="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 flex flex-col gap-2">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Miglior Serie</span>
        <span class="material-symbols-outlined icon-filled text-[#FFD700] text-lg">emoji_events</span>
      </div>
      <p class="font-headline font-extrabold text-3xl">
        ${Math.max(...MODULES.map(m => streakOf(m.id)), 0)}<span class="text-lg text-on-surface/30 font-normal">/${REQUIRED_STREAK}</span>
      </p>
      <div class="flex gap-1 mt-1">
        ${Array.from({length: REQUIRED_STREAK}, (_, i) => `
          <div class="flex-1 h-1 rounded-full ${i < Math.max(...MODULES.map(m => streakOf(m.id)), 0) ? 'bg-[#FFD700]' : 'bg-surface-container-lowest'}"></div>
        `).join('')}
      </div>
      <p class="text-[10px] text-on-surface-variant">quiz perfetti consecutivi</p>
    </div>

    <!-- Rank card -->
    <div class="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 flex flex-col gap-2">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Posizione</span>
        <div class="flex items-center gap-1">
          <div class="w-1.5 h-1.5 rounded-full bg-[#fe582c] animate-pulse"></div>
          <span class="text-[10px] font-bold text-[#fe582c]">LIVE</span>
        </div>
      </div>
      <p class="font-headline font-extrabold text-3xl" id="dash-rank">#—</p>
      <!-- Mini leaderboard -->
      <div id="dash-mini-lb" class="space-y-1 mt-1">
        <div class="flex items-center gap-2">
          <span class="w-4 text-[10px] font-black text-[#FFD700]">1</span>
          <div class="w-5 h-5 rounded-full bg-surface-container-high flex items-center justify-center"><span class="material-symbols-outlined text-[11px] text-on-surface-variant">person</span></div>
          <span class="flex-1 text-[11px] text-on-surface-variant truncate">—</span>
          <span class="text-[10px] font-bold text-on-surface-variant">—</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-4 text-[10px] font-black text-on-surface-variant">2</span>
          <div class="w-5 h-5 rounded-full bg-surface-container-high flex items-center justify-center"><span class="material-symbols-outlined text-[11px] text-on-surface-variant">person</span></div>
          <span class="flex-1 text-[11px] text-on-surface-variant truncate">—</span>
          <span class="text-[10px] font-bold text-on-surface-variant">—</span>
        </div>
      </div>
      <button onclick="navigate('leaderboard')" class="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#fe582c] flex items-center gap-1">
        Classifica completa <span class="material-symbols-outlined text-xs">arrow_forward</span>
      </button>
    </div>
  </section>

  <!-- Module challenges -->
  <section class="space-y-4">
    <div class="flex justify-between items-end">
      <div>
        <span class="text-primary font-label text-[11px] font-bold uppercase tracking-[0.3em]">CURRICULUM CORE</span>
        <h3 class="font-headline font-extrabold text-3xl mt-1">SFIDE DISPONIBILI</h3>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      ${MODULES.map(m => renderModuleCard(m)).join('')}
    </div>
  </section>
  `;

  // Fill rank + mini leaderboard
  if (typeof apiFetch === 'function') {
    apiFetch('/api/leaderboard').then(r => r.json()).then(({ leaderboard }) => {
      const lb     = leaderboard || [];
      const me     = lb.find(u => u.isMe);
      const rankEl = document.getElementById('dash-rank');
      const miniEl = document.getElementById('dash-mini-lb');
      const fmtXP  = xp => xp >= 1000 ? (xp/1000).toFixed(1)+'k' : xp + ' XP';

      if (rankEl && me) rankEl.textContent = '#' + me.rank;

      if (miniEl && lb.length) {
        const top2 = lb.slice(0, 2);
        miniEl.innerHTML = top2.map(p => `
          <div class="flex items-center gap-2">
            <span class="w-4 text-[10px] font-black ${p.rank===1?'text-[#FFD700]':p.rank===2?'text-on-surface-variant':'text-on-surface-variant'}">${p.rank}</span>
            <div class="w-5 h-5 rounded-full bg-surface-container-high flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[11px] ${p.isMe?'text-[#fe582c]':'text-on-surface-variant'}">${p.isMe?'person':'person_outline'}</span>
            </div>
            <span class="flex-1 text-[11px] ${p.isMe?'text-[#fe582c] font-bold':'text-on-surface-variant'} truncate">${p.isMe?'Tu':p.displayName||p.username}</span>
            <span class="text-[10px] font-bold text-on-surface-variant shrink-0">${fmtXP(p.xp)}</span>
          </div>
        `).join('');
      }
    }).catch(() => {});
  }
}

function renderModuleCard(m) {
  const unlocked = isUnlocked(m);
  const done     = streakOf(m.id) >= REQUIRED_STREAK;
  const streak   = streakOf(m.id);

  return `
  <div class="group bg-surface-container-high p-5 rounded-xl flex flex-col gap-4 border border-transparent hover:border-primary/20 transition-all ${unlocked ? 'cursor-pointer' : 'opacity-55'}"
       ${unlocked ? `onclick="navigate('quiz-run',{moduleId:'${m.id}'})"` : ''}>
    <div class="flex items-start justify-between">
      <div class="w-12 h-12 rounded-lg bg-surface-container-lowest flex items-center justify-center">
        <span class="material-symbols-outlined ${done ? 'icon-filled text-[#22c55e]' : 'text-primary'}">${done ? 'check_circle' : m.icon}</span>
      </div>
      <span class="text-[10px] font-black px-2 py-1 rounded ${unlocked ? m.levelColor : 'text-on-surface-variant bg-surface-container-lowest'}">
        ${!unlocked ? '🔒 BLOCCATO' : done ? '✓ COMPLETATO' : m.level}
      </span>
    </div>
    <div>
      <h5 class="font-headline font-bold text-lg group-hover:text-primary transition-colors">${m.title}</h5>
      <p class="text-xs text-on-surface-variant mt-1 line-clamp-2">${unlocked ? m.descr : m.unlockLabel}</p>
    </div>
    ${unlocked && !done ? `
      <!-- Barra progressione sequenza -->
      <div>
        <div class="flex justify-between text-[10px] font-bold text-on-surface-variant mb-1.5">
          <span>SEQUENZA PERFETTA</span>
          <span class="text-primary">${streak}/${REQUIRED_STREAK}</span>
        </div>
        <div class="flex gap-1">
          ${Array.from({length: REQUIRED_STREAK}, (_, i) => `
            <div class="flex-1 h-2 rounded-full ${i < streak ? 'bg-primary-container' : 'bg-surface-container-lowest'}"></div>
          `).join('')}
        </div>
        <p class="text-[10px] text-on-surface-variant mt-1.5">${REQUIRED_STREAK - streak} quiz perfetti ancora</p>
      </div>
    ` : done ? `
      <div class="flex gap-1">
        ${Array.from({length: REQUIRED_STREAK}, () => `<div class="flex-1 h-2 rounded-full bg-[#22c55e]"></div>`).join('')}
      </div>
    ` : ''}
    <div class="flex items-center gap-3 text-[10px] font-bold text-on-surface-variant">
      <span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">timer</span>${m.time}</span>
      <span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">quiz</span>${QUESTIONS_PER_RUN} DOM.</span>
      <span class="flex items-center gap-1 ml-auto text-primary"><span class="material-symbols-outlined text-sm icon-filled">bolt</span>+${m.xpReward}</span>
    </div>
  </div>
  `;
}

// ─────────────────────────────────────────────
// QUIZ SELECT
// ─────────────────────────────────────────────
function renderQuizSelect(el) {
  const modColor = { dotcom:'#fe582c', expert:'#91ccff', traffic:'#22c55e' };

  el.innerHTML = `
  <!-- Header -->
  <div class="flex items-start justify-between gap-4 mb-2">
    <div>
      <span class="text-[11px] font-black tracking-[0.3em] text-primary/70 uppercase">Selezione Modulo</span>
      <h2 class="font-headline font-extrabold text-5xl tracking-tighter leading-none mt-1">SCEGLI<br>LA SFIDA.</h2>
    </div>
    <!-- Rules pill -->
    <div class="shrink-0 bg-surface-container-high border border-outline-variant/15 rounded-2xl p-4 text-right max-w-[160px]">
      <p class="font-headline font-extrabold text-2xl text-primary">${REQUIRED_STREAK}✕</p>
      <p class="text-[10px] text-on-surface-variant leading-snug mt-0.5">quiz perfetti<br>consecutivi</p>
      <p class="text-[10px] font-black text-on-surface mt-2">${QUESTIONS_PER_RUN} DOM. · 100%</p>
    </div>
  </div>

  <!-- Module cards -->
  <div class="space-y-3">
    ${MODULES.map(m => {
      const unlocked = isUnlocked(m);
      const done     = streakOf(m.id) >= REQUIRED_STREAK;
      const streak   = streakOf(m.id);
      const col      = modColor[m.id];

      return `
      <div class="group relative overflow-hidden rounded-2xl border transition-all duration-200
        ${unlocked && !done
          ? 'border-outline-variant/15 hover:border-['+col+']/40 cursor-pointer bg-surface-container-low'
          : done
            ? 'border-[#22c55e]/25 bg-[#22c55e]/04 cursor-pointer'
            : 'border-outline-variant/08 bg-surface-container-low/60 cursor-not-allowed opacity-60'}"
        style="${done ? 'background:rgba(34,197,94,0.03)' : ''}"
        ${unlocked ? `onclick="navigate('quiz-run',{moduleId:'${m.id}'})"` : ''}>

        <!-- Colour accent top bar -->
        <div class="h-0.5 w-full" style="background:${done ? '#22c55e' : unlocked ? col : 'rgba(255,255,255,0.06)'}"></div>

        <div class="p-5 md:p-6">
          <div class="flex items-start gap-4">
            <!-- Icon -->
            <div class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border"
              style="background:${col}12; border-color:${col}25">
              <span class="material-symbols-outlined text-xl ${done ? 'icon-filled' : ''}"
                style="color:${done ? '#22c55e' : col}">${done ? 'check_circle' : m.icon}</span>
            </div>

            <!-- Text -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <span class="text-[9px] font-black tracking-[0.2em] text-on-surface-variant">MOD ${m.num}</span>
                <span class="text-[9px] px-2 py-0.5 rounded-full font-black border
                  ${!unlocked ? 'text-on-surface-variant border-outline-variant/20 bg-transparent'
                    : done    ? 'text-[#22c55e] border-[#22c55e]/30 bg-[#22c55e]/08'
                              : m.levelColor + ' border-transparent'}"
                  style="${done ? 'background:rgba(34,197,94,0.07)' : ''}">
                  ${!unlocked ? '🔒 BLOCCATO' : done ? '✓ COMPLETATO' : m.level}
                </span>
              </div>
              <h4 class="font-headline font-bold text-xl leading-tight group-hover:opacity-90 transition-opacity">${m.title}</h4>
              <p class="text-xs text-on-surface-variant mt-0.5 line-clamp-1">${unlocked ? m.descr : m.unlockLabel}</p>
            </div>

            <!-- Right stats -->
            <div class="shrink-0 text-right">
              <p class="font-headline font-extrabold text-2xl" style="color:${done ? '#22c55e' : col}">${streak}/${REQUIRED_STREAK}</p>
              <p class="text-[9px] text-on-surface-variant">serie</p>
              <p class="text-[10px] font-black mt-1" style="color:${col}">+${m.xpReward} XP</p>
            </div>
          </div>

          ${unlocked ? `
          <!-- Streak progress -->
          <div class="mt-4 flex gap-1.5">
            ${Array.from({length: REQUIRED_STREAK}, (_, i) => `
              <div class="flex-1 h-2 rounded-full transition-all"
                style="background:${i < streak ? (done ? '#22c55e' : col) : 'rgba(255,255,255,0.06)'}"></div>
            `).join('')}
          </div>
          <p class="text-[10px] mt-1.5" style="color:${done ? '#22c55e' : 'rgba(228,190,181,0.5)'}">
            ${done ? 'Modulo completato — puoi continuare a fare quiz' : `${REQUIRED_STREAK - streak} quiz perfetti alla prossima sfida`}
          </p>
          ` : ''}
        </div>
      </div>`;
    }).join('')}
  </div>

  <!-- Rules footer -->
  <div class="mt-4 grid grid-cols-3 gap-3">
    ${[
      ['bolt','10/10 per avanzare','Ogni risposta deve essere corretta'],
      ['shuffle','Domande uniche','Nessuna ripetizione entro la serie'],
      ['lock_open','5 quiz consecutivi','Per sbloccare il modulo successivo'],
    ].map(([icon,title,sub]) => `
      <div class="bg-surface-container-low border border-outline-variant/10 rounded-xl p-3 text-center">
        <span class="material-symbols-outlined icon-filled text-primary text-lg">${icon}</span>
        <p class="font-headline font-bold text-xs mt-1">${title}</p>
        <p class="text-[10px] text-on-surface-variant mt-0.5 leading-snug">${sub}</p>
      </div>
    `).join('')}
  </div>
  `;
}

// ─────────────────────────────────────────────
// QUIZ RUN
// ─────────────────────────────────────────────
function renderQuizRun(el, extra) {
  const { moduleId } = extra || {};
  if (!moduleId) { navigate('quiz-select'); return; }
  Q = { moduleId, questions: pickQuestions(moduleId), idx: 0, score: 0, answered: false };
  showQuestion(el);
}

function showQuestion(el) {
  if (Q.idx >= Q.questions.length) {
    navigate('quiz-result', { moduleId: Q.moduleId, score: Q.score, total: Q.questions.length });
    return;
  }
  const q      = Q.questions[Q.idx];
  const total  = Q.questions.length;
  const pct    = Math.round((Q.idx / total) * 100);
  const mod    = MODULES.find(m => m.id === Q.moduleId);
  const streak = streakOf(Q.moduleId);
  const modCol = { dotcom:'#fe582c', expert:'#91ccff', traffic:'#22c55e' }[Q.moduleId] || '#fe582c';
  Q.answered   = false;

  el.innerHTML = `
  <!-- Top bar -->
  <div class="flex items-center justify-between gap-3 mb-4">
    <button onclick="confirmAbort()"
      class="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors text-[11px] font-black uppercase tracking-widest">
      <span class="material-symbols-outlined text-base">arrow_back</span>Esci
    </button>
    <!-- Progress pill -->
    <div class="flex-1 flex items-center gap-2">
      <div class="flex-1 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
        <div class="h-full rounded-full transition-all duration-500"
          style="width:${pct}%; background:${modCol}"></div>
      </div>
      <span class="font-headline font-extrabold text-sm shrink-0" style="color:${modCol}">${Q.idx+1}/${total}</span>
    </div>
    <!-- Score so far -->
    <div class="flex items-center gap-1 bg-surface-container-high rounded-full px-3 py-1 shrink-0">
      <span class="material-symbols-outlined icon-filled text-[#22c55e] text-sm">check_circle</span>
      <span class="font-headline font-extrabold text-sm" id="live-score">${Q.score}</span>
    </div>
  </div>

  <!-- Serie dots -->
  <div class="flex items-center gap-1.5 mb-6">
    <span class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mr-1">Serie</span>
    ${Array.from({length: REQUIRED_STREAK}, (_, i) => `
      <div class="w-5 h-2 rounded-full transition-all"
        style="background:${i < streak ? modCol : 'rgba(255,255,255,0.07)'}"></div>
    `).join('')}
    <span class="text-[10px] font-bold ml-1" style="color:${modCol}">${streak}/${REQUIRED_STREAK}</span>
  </div>

  <!-- Question card -->
  <div class="relative rounded-2xl overflow-hidden mb-5" style="background:rgba(255,255,255,0.025); border:1px solid rgba(255,255,255,0.06)">
    <!-- Module accent line -->
    <div class="h-0.5 w-full" style="background:${modCol}"></div>
    <!-- Big question number watermark -->
    <div class="absolute top-4 right-6 font-headline font-extrabold text-[80px] leading-none select-none pointer-events-none"
      style="color:${modCol}08; line-height:1">${String(Q.idx+1).padStart(2,'0')}</div>

    <div class="p-6 md:p-8 relative z-10">
      <div class="flex items-center gap-2 mb-5">
        <span class="inline-flex items-center gap-1.5 text-[9px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded-full border"
          style="color:${modCol}; background:${modCol}10; border-color:${modCol}25">
          <span class="w-1.5 h-1.5 rounded-full" style="background:${modCol}"></span>${mod.title}
        </span>
        <span class="text-[9px] text-on-surface-variant font-bold uppercase tracking-widest">Scelta Multipla</span>
      </div>
      <h3 class="text-lg md:text-xl font-extrabold font-headline leading-snug">${q.q}</h3>
    </div>
  </div>

  <!-- Options -->
  <div class="grid gap-2.5 mb-5" id="options-grid">
    ${['A','B','C','D'].map((letter, i) => `
      <button class="option-btn group relative flex items-center gap-4 p-4 md:p-5 rounded-xl text-left border-2 border-transparent transition-all duration-150 active:scale-[0.99]"
              style="background:rgba(255,255,255,0.03)"
              data-idx="${i}" onclick="handleAnswer(${i})">
        <span class="opt-letter w-9 h-9 flex items-center justify-center rounded-lg font-headline font-extrabold text-sm transition-all shrink-0"
          style="background:rgba(255,255,255,0.06); color:${modCol}">${letter}</span>
        <span class="text-sm font-semibold text-on-surface leading-snug">${q.opts[i]}</span>
      </button>
    `).join('')}
  </div>

  <!-- Feedback box -->
  <div id="quiz-feedback" class="hidden rounded-xl text-sm leading-relaxed font-medium p-4 mb-4"></div>

  <!-- Next button -->
  <div class="flex justify-end">
    <button id="next-btn" onclick="advanceQuestion()"
      class="hidden px-8 py-3.5 font-black font-label text-[11px] uppercase tracking-[0.15em] rounded-xl shadow-xl hover:opacity-90 transition-all active:scale-95 flex items-center gap-2"
      style="background:linear-gradient(135deg,#FFB4A2,#FE582C); color:#3c0800; box-shadow:0 8px 24px rgba(254,88,44,0.2)">
      ${Q.idx < total - 1 ? 'Prossima domanda' : 'Vedi risultati'}
      <span class="material-symbols-outlined icon-filled text-base">arrow_forward</span>
    </button>
  </div>
  `;
}

// Abbandona il quiz (azzera la serie)
window.confirmAbort = function() {
  if (!confirm('Vuoi abbandonare? La serie di quiz perfetti si azzererà.')) return;
  resetStreak(Q.moduleId);
  navigate('quiz-select');
};

window.handleAnswer = function(chosen) {
  if (Q.answered) return;
  Q.answered = true;

  const q       = Q.questions[Q.idx];
  const correct = q.a;
  const ok      = chosen === correct;
  if (ok) Q.score++;

  // Update live score badge
  const scoreEl = document.getElementById('live-score');
  if (scoreEl) scoreEl.textContent = Q.score;

  let streakBroken = false;
  if (!ok && streakOf(Q.moduleId) > 0) streakBroken = true;

  // Style options
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
    const i = parseInt(btn.dataset.idx);
    if (i === correct) {
      btn.classList.add('option-correct');
      btn.querySelector('.opt-letter').style.cssText = 'background:#22c55e !important; color:#052e16 !important';
    } else if (i === chosen && !ok) {
      btn.classList.add('option-wrong');
      btn.querySelector('.opt-letter').style.cssText = 'background:#ffb4ab !important; color:#690005 !important';
    } else {
      btn.style.opacity = '0.35';
    }
  });

  // Feedback
  const fb = document.getElementById('quiz-feedback');
  fb.className = `rounded-xl p-4 text-sm leading-relaxed font-medium ${ok
    ? 'bg-[#22c55e]/08 border border-[#22c55e]/25 text-[#86efac]'
    : 'bg-[#ffb4ab]/08 border border-[#ffb4ab]/20 text-[#ffb4ab]'}`;
  fb.style.background = ok ? 'rgba(34,197,94,0.05)' : 'rgba(255,180,171,0.05)';
  fb.innerHTML = `
    <div class="flex items-start gap-3">
      <span class="material-symbols-outlined icon-filled text-lg shrink-0 mt-0.5">${ok ? 'check_circle' : 'cancel'}</span>
      <div>
        <strong class="block mb-1">${ok ? 'Risposta corretta!' : 'Non esatto.'}</strong>
        <span class="opacity-80">${q.exp}</span>
        ${streakBroken ? '<p class="text-[11px] opacity-60 mt-2">⚠ La serie si azzererà alla fine di questo quiz.</p>' : ''}
      </div>
    </div>`;
  fb.classList.remove('hidden');
  document.getElementById('next-btn').classList.remove('hidden');
};

window.advanceQuestion = function() {
  Q.idx++;
  Q.answered = false;
  if (Q.idx >= Q.questions.length) {
    navigate('quiz-result', { moduleId: Q.moduleId, score: Q.score, total: Q.questions.length });
  } else {
    showQuestion(document.getElementById('app'));
  }
};

// ─────────────────────────────────────────────
// QUIZ RESULT
// ─────────────────────────────────────────────
function renderQuizResult(el, extra) {
  const { moduleId, score, total } = extra || {};
  const mod     = MODULES.find(m => m.id === moduleId);
  const perfect = score === total;
  const prog    = S.progress[moduleId];

  // Aggiorna la serie
  if (perfect) {
    // Aggiungi le domande usate alla lista usedInSeq
    const usedNow = Q.questions.map(q => q._poolIdx);
    // Se il pool è quasi esaurito, resetta usedInSeq per il prossimo ciclo
    const newUsed = [...new Set([...prog.usedInSeq, ...usedNow])];
    const poolSize = QUIZ_DATA[moduleId].length;
    prog.usedInSeq     = newUsed.length >= poolSize ? [] : newUsed;
    prog.perfectStreak = Math.min(prog.perfectStreak + 1, REQUIRED_STREAK);
  } else {
    // Azzera tutto: streak e domande usate
    prog.perfectStreak = 0;
    prog.usedInSeq     = [];
  }

  S.streak++;
  const xpGained = perfect ? mod.xpReward : Math.round((score / total) * mod.xpReward * 0.4);
  addXP(xpGained);
  save();

  const newStreak    = prog.perfectStreak;
  const justUnlocked = perfect && newStreak === REQUIRED_STREAK;
  const nextMod      = MODULES.find(m => m.unlockReq === moduleId);

  const acc = Math.round((score / total) * 100);
  const resultConfig = perfect
    ? { label:'PERFETTO!',  emoji:'🎯', heroFrom:'#052e16', heroBorder:'#22c55e', col:'#22c55e', bg:'rgba(34,197,94,0.06)' }
    : acc >= 80
    ? { label:'QUASI!',     emoji:'🔥', heroFrom:'#130600', heroBorder:'#fe582c', col:'#fe582c', bg:'rgba(254,88,44,0.06)' }
    : acc >= 50
    ? { label:'IN CRESCITA',emoji:'📈', heroFrom:'#001e31', heroBorder:'#91ccff', col:'#91ccff', bg:'rgba(145,204,255,0.05)' }
    : { label:'RIPROVA',    emoji:'💪', heroFrom:'#1a0000', heroBorder:'#ffb4ab', col:'#ffb4ab', bg:'rgba(255,180,171,0.05)' };
  const rc = resultConfig;

  el.innerHTML = `
  <!-- Result hero -->
  <section class="relative rounded-2xl overflow-hidden mb-5 p-7 md:p-10"
    style="background:linear-gradient(135deg,${rc.heroFrom} 0%,#1c1b1b 60%,#131313 100%); border:1px solid ${rc.heroBorder}20">
    <div class="absolute top-0 right-0 w-72 h-72 rounded-full blur-[80px] pointer-events-none"
      style="background:${rc.col}12"></div>
    <div class="relative z-10 flex flex-col md:flex-row items-start md:items-end gap-6">
      <div class="flex-1">
        <span class="text-[11px] font-black tracking-[0.2em] uppercase block mb-2" style="color:${rc.col}80">${mod.title} · Quiz ${Q.idx + 1 > 0 ? 'completato' : ''}</span>
        <h2 class="font-headline font-extrabold tracking-tighter leading-none" style="font-size:clamp(3rem,8vw,5rem)">
          ${rc.emoji}<br><span style="color:${rc.col}">${rc.label}</span>
        </h2>
      </div>
      <!-- Big score -->
      <div class="relative shrink-0">
        <div class="w-32 h-32 rounded-2xl flex flex-col items-center justify-center"
          style="background:${rc.col}10; border:2px solid ${rc.col}30">
          <span class="font-headline font-extrabold text-5xl leading-none" style="color:${rc.col}">${score}</span>
          <span class="text-on-surface-variant text-sm font-bold mt-1">/ ${total}</span>
        </div>
        <div class="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black"
          style="background:${rc.col}; color:#0a0a0a">${acc}%</div>
      </div>
    </div>
  </section>

  <!-- Streak card -->
  <div class="rounded-2xl p-5 mb-4 border" style="background:${perfect ? 'rgba(34,197,94,0.04)' : 'rgba(255,255,255,0.02)'}; border-color:${perfect ? '#22c55e30' : 'rgba(255,255,255,0.07)'}">
    <div class="flex items-center justify-between mb-3">
      <div>
        <p class="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Sequenza Perfetta</p>
        <p class="font-headline font-bold text-2xl mt-0.5 leading-none">${newStreak}<span class="text-on-surface-variant text-lg font-normal"> / ${REQUIRED_STREAK}</span></p>
      </div>
      <span class="text-[10px] font-black px-3 py-1.5 rounded-full border"
        style="${perfect
          ? 'background:rgba(34,197,94,0.1); color:#22c55e; border-color:#22c55e30'
          : 'background:rgba(255,180,171,0.08); color:#ffb4ab; border-color:#ffb4ab20'}">
        ${perfect ? '+1 STREAK ✓' : 'STREAK AZZERATA ✗'}
      </span>
    </div>
    <div class="flex gap-2 mb-2">
      ${Array.from({length: REQUIRED_STREAK}, (_, i) => `
        <div class="flex-1 h-3 rounded-full transition-all duration-500"
          style="background:${i < newStreak ? '#22c55e' : 'rgba(255,255,255,0.05)'}"></div>
      `).join('')}
    </div>
    <p class="text-[11px] text-on-surface-variant">
      ${newStreak >= REQUIRED_STREAK
        ? `🏆 Modulo completato!${nextMod ? ' <strong class="text-on-surface">' + nextMod.title + '</strong> sbloccato.' : ' Hai completato tutto!'}`
        : perfect
          ? `Ancora <strong class="text-on-surface">${REQUIRED_STREAK - newStreak}</strong> quiz perfetti per sbloccare il modulo successivo.`
          : 'Devi rispondere correttamente a <strong class="text-on-surface">TUTTE</strong> le 10 domande per avanzare nella serie.'}
    </p>
  </div>

  <!-- Stats row -->
  <div class="grid grid-cols-3 gap-3 mb-5">
    <div class="rounded-xl p-4 text-center border border-outline-variant/10 bg-surface-container-low">
      <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Accuratezza</p>
      <p class="font-headline font-extrabold text-2xl" style="color:${rc.col}">${acc}%</p>
    </div>
    <div class="rounded-xl p-4 text-center border border-outline-variant/10 bg-surface-container-low">
      <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">XP Guadagnati</p>
      <p class="font-headline font-extrabold text-2xl text-[#91ccff]">+${xpGained}</p>
    </div>
    <div class="rounded-xl p-4 text-center border border-outline-variant/10 bg-surface-container-low">
      <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Livello</p>
      <p class="font-headline font-bold text-lg">${levelLabel()}</p>
    </div>
  </div>

  ${justUnlocked && nextMod ? `
  <div class="relative overflow-hidden rounded-2xl p-5 mb-5 flex items-center gap-4"
    style="background:linear-gradient(135deg,rgba(34,197,94,0.1),rgba(254,88,44,0.08)); border:1px solid rgba(34,197,94,0.3)">
    <div class="w-12 h-12 rounded-xl bg-[#22c55e]/15 flex items-center justify-center shrink-0">
      <span class="material-symbols-outlined icon-filled text-[#22c55e] text-2xl">lock_open</span>
    </div>
    <div>
      <p class="font-headline font-black text-base text-[#22c55e]">NUOVO MODULO SBLOCCATO!</p>
      <p class="text-sm text-on-surface-variant mt-0.5"><strong class="text-on-surface">${nextMod.title}</strong> è ora disponibile.</p>
    </div>
  </div>
  ` : ''}

  <!-- CTAs -->
  <div class="flex flex-wrap gap-3">
    <button onclick="navigate('quiz-run', {moduleId:'${moduleId}'})"
      class="flex-1 min-w-0 px-6 py-3.5 font-black font-label text-[11px] uppercase tracking-widest rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2"
      style="background:linear-gradient(135deg,#FFB4A2,#FE582C); color:#3c0800; box-shadow:0 8px 24px rgba(254,88,44,0.15)">
      <span class="material-symbols-outlined text-base icon-filled">replay</span>RIFAI
    </button>
    <button onclick="navigate('quiz-select')"
      class="flex-1 min-w-0 px-6 py-3.5 bg-surface-container-high border border-primary/20 text-on-surface font-black font-label text-[11px] uppercase tracking-widest rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2">
      <span class="material-symbols-outlined text-base">apps</span>MODULI
    </button>
    <button onclick="navigate('strategy')"
      class="px-5 py-3.5 bg-surface-container-high text-on-surface-variant font-black font-label text-[11px] uppercase tracking-widest rounded-xl active:scale-95 transition-all flex items-center gap-2">
      <span class="material-symbols-outlined text-base">menu_book</span>STUDIA
    </button>
  </div>
  `;
}

// ─────────────────────────────────────────────
// HELPERS QUIZ
// ─────────────────────────────────────────────
function resetStreak(moduleId) {
  S.progress[moduleId].perfectStreak = 0;
  S.progress[moduleId].usedInSeq     = [];
  save();
}

// ─────────────────────────────────────────────
// LEADERBOARD  (real users from API)
// ─────────────────────────────────────────────
function renderLeaderboard(el) {
  el.innerHTML = `
  <!-- Hero header -->
  <section class="relative rounded-2xl overflow-hidden p-8 mb-1"
    style="background:linear-gradient(135deg,#0e0800 0%,#1c1b1b 55%,#131313 100%)">
    <div class="absolute top-0 right-0 w-64 h-64 bg-[#FFD700]/6 rounded-full blur-[80px] pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-48 h-48 bg-[#fe582c]/6 rounded-full blur-[70px] pointer-events-none"></div>
    <div class="relative z-10 flex items-end justify-between gap-4">
      <div>
        <span class="text-[11px] font-black tracking-[0.3em] text-[#FFD700]/70 uppercase">Live Ranking</span>
        <h2 class="font-headline font-extrabold text-5xl md:text-6xl tracking-tighter leading-none mt-1">
          CLASSI<span class="text-[#fe582c]">FICA.</span>
        </h2>
        <p class="text-on-surface-variant text-sm mt-3 max-w-sm">Chi studia di più scala più in alto. Scala la classifica completando i quiz con il punteggio perfetto.</p>
      </div>
      <div class="hidden md:flex flex-col items-center gap-1 shrink-0">
        <span class="text-5xl">🏆</span>
        <div class="flex items-center gap-1.5 bg-[#FFD700]/10 border border-[#FFD700]/20 rounded-full px-3 py-1 mt-1">
          <div class="w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-pulse"></div>
          <span class="text-[10px] font-black text-[#FFD700]">LIVE</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Content placeholder -->
  <div id="lb-content" class="flex justify-center py-16">
    <div class="flex flex-col items-center gap-3">
      <span class="material-symbols-outlined text-[#fe582c] text-4xl" style="animation:spin 1s linear infinite">refresh</span>
      <p class="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Caricamento classifica…</p>
    </div>
  </div>
  <style>@keyframes spin{to{transform:rotate(360deg)}}</style>
  `;

  apiFetch('/api/leaderboard')
    .then(r => r.json())
    .then(({ leaderboard }) => {
      const lb    = leaderboard || [];
      const me    = lb.find(u => u.isMe);
      const maxXP = lb.length ? Math.max(...lb.map(u => u.xp), 1) : 1;
      const fmtXP = xp => xp >= 1000 ? (xp/1000).toFixed(1)+'k' : String(xp);
      const initials = name => (name||'?').split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);

      // ── Colours per rank ──
      const rankStyle = [
        { ring:'border-[#FFD700]',   bg:'bg-[#FFD700]/10',  text:'text-[#FFD700]',   glow:'shadow-[0_0_24px_rgba(255,215,0,0.15)]'   },
        { ring:'border-[#C0C0C0]',   bg:'bg-[#C0C0C0]/10',  text:'text-[#C0C0C0]',   glow:'' },
        { ring:'border-[#CD7F32]',   bg:'bg-[#CD7F32]/10',  text:'text-[#CD7F32]',   glow:'' },
      ];
      const getRankStyle = rank => rankStyle[rank-1] || { ring:'border-outline-variant/20', bg:'bg-surface-container-high', text:'text-on-surface-variant', glow:'' };

      // ── Podium (top 3) ──
      let podiumHTML = '';
      if (lb.length >= 1) {
        // podium visual order: 2nd · 1st · 3rd
        const slots = [lb[1], lb[0], lb[2]];
        const colH  = ['h-[100px]', 'h-[130px]', 'h-[80px]'];   // column base height
        const avH   = ['w-14 h-14', 'w-16 h-16', 'w-12 h-12'];  // avatar size
        const nameS = ['text-sm', 'text-base', 'text-sm'];

        podiumHTML = `
        <section class="mb-2">
          <div class="flex items-end gap-2 justify-center px-2">
            ${slots.map((p, slot) => {
              if (!p) return '<div class="flex-1"></div>';
              const rs = getRankStyle(p.rank);
              const is1 = p.rank === 1;
              return `
              <div class="flex-1 flex flex-col items-center gap-2 ${is1 ? 'pb-0' : 'pb-2'}">
                <!-- Name above -->
                <div class="text-center px-1 mb-1">
                  <p class="font-headline font-bold ${nameS[slot]} leading-tight truncate max-w-[90px]">
                    ${p.isMe ? '<span class="text-[#fe582c]">Tu</span>' : (p.displayName||p.username).split(' ')[0]}
                  </p>
                  <p class="text-[10px] text-on-surface-variant mt-0.5">${fmtXP(p.xp)} XP</p>
                </div>
                <!-- Avatar -->
                <div class="relative">
                  <div class="${avH[slot]} rounded-full border-2 ${rs.ring} ${rs.bg} ${rs.glow} flex items-center justify-center font-headline font-extrabold ${is1 ? 'text-xl' : 'text-base'} ${rs.text}">
                    ${initials(p.displayName||p.username)}
                  </div>
                  ${is1 ? `<div class="absolute -top-3 left-1/2 -translate-x-1/2 text-xl leading-none">👑</div>` : ''}
                </div>
                <!-- Podium block -->
                <div class="${colH[slot]} w-full rounded-t-xl flex flex-col items-center justify-end pb-3 gap-1
                  ${is1 ? 'bg-gradient-to-b from-[#FFD700]/15 to-[#FFD700]/5 border-t border-x border-[#FFD700]/20'
                         : slot===1 ? 'bg-gradient-to-b from-[#C0C0C0]/10 to-transparent border-t border-x border-white/10'
                         : 'bg-gradient-to-b from-[#CD7F32]/10 to-transparent border-t border-x border-white/10'}">
                  <span class="text-2xl">${['🥇','🥈','🥉'][p.rank-1]||p.rank}</span>
                  <span class="font-headline font-extrabold ${is1 ? 'text-2xl text-[#FFD700]' : 'text-xl text-on-surface-variant'}">#${p.rank}</span>
                </div>
              </div>`;
            }).join('')}
          </div>
        </section>`;
      }

      // ── "La tua posizione" banner (shown when user is NOT in top 3) ──
      let myBannerHTML = '';
      if (me && me.rank > 3) {
        const behind = lb[me.rank - 2]; // user directly above
        myBannerHTML = `
        <div class="relative overflow-hidden rounded-xl border border-[#fe582c]/30 bg-[#fe582c]/08 p-4 mb-2"
          style="background:rgba(254,88,44,0.06)">
          <div class="absolute top-0 right-0 w-32 h-32 bg-[#fe582c]/10 rounded-full blur-[40px]"></div>
          <div class="relative z-10 flex items-center gap-4">
            <div class="w-11 h-11 rounded-full border-2 border-[#fe582c]/50 bg-[#fe582c]/10 flex items-center justify-center font-headline font-extrabold text-base text-[#fe582c] shrink-0">
              ${initials(me.displayName||me.username)}
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-headline font-bold text-sm text-[#fe582c]">La tua posizione</p>
              <p class="text-[10px] text-on-surface-variant mt-0.5 truncate">${me.displayName||me.username} · ${me.moduliCompletati} moduli · ${me.streak} quiz</p>
              ${behind ? `<p class="text-[10px] text-on-surface-variant mt-0.5">+${behind.xp - me.xp} XP da <strong class="text-on-surface">#${behind.rank} ${(behind.displayName||behind.username).split(' ')[0]}</strong></p>` : ''}
            </div>
            <div class="text-right shrink-0">
              <p class="font-headline font-extrabold text-2xl text-[#fe582c]">#${me.rank}</p>
              <p class="text-[10px] text-on-surface-variant">${fmtXP(me.xp)} XP</p>
            </div>
          </div>
          <!-- XP progress bar toward the person above -->
          ${behind ? (() => {
            const range = behind.xp - me.xp;
            const pct   = Math.max(0, Math.min(100, range > 0 ? 100 - (range / (behind.xp + 1)) * 100 : 100));
            return `<div class="mt-3">
              <div class="flex justify-between text-[10px] text-on-surface-variant mb-1">
                <span>Distanza da #${behind.rank}</span><span class="text-[#fe582c] font-bold">${range} XP</span>
              </div>
              <div class="h-1.5 w-full bg-surface-container-lowest rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-[#ffb4a2] to-[#fe582c] rounded-full" style="width:${pct.toFixed(0)}%"></div>
              </div>
            </div>`;
          })() : ''}
        </div>`;
      }

      // ── Full list ──
      const listHTML = lb.map((p, i) => {
        const rs   = getRankStyle(p.rank);
        const xpPct = maxXP > 0 ? Math.round((p.xp / maxXP) * 100) : 0;
        const modDots = ['dotcom','expert','traffic'].map((mid, di) => {
          const done = (p.progress?.[mid]?.perfectStreak ?? 0) >= REQUIRED_STREAK;
          const colors = ['bg-[#fe582c]','bg-[#91ccff]','bg-[#22c55e]'];
          return `<div class="w-2 h-2 rounded-full ${done ? colors[di] : 'bg-surface-container-high'}" title="${mid}"></div>`;
        }).join('');

        return `
        <div class="group relative flex items-center gap-3 p-4 rounded-xl transition-all
          ${p.isMe
            ? 'bg-[#fe582c]/08 border border-[#fe582c]/25 shadow-lg shadow-[#fe582c]/5'
            : 'bg-surface-container-low border border-transparent hover:border-outline-variant/20'}"
          style="${p.isMe ? 'background:rgba(254,88,44,0.05)' : ''}">

          <!-- Rank -->
          <div class="w-9 text-center shrink-0">
            ${p.rank <= 3
              ? `<span class="text-xl leading-none">${['🥇','🥈','🥉'][p.rank-1]}</span>`
              : `<span class="font-headline font-extrabold text-lg ${p.isMe ? 'text-[#fe582c]' : 'text-on-surface-variant/50'}">${p.rank}</span>`}
          </div>

          <!-- Avatar -->
          <div class="w-10 h-10 rounded-full border ${rs.ring} ${rs.bg} flex items-center justify-center font-headline font-bold text-sm ${rs.text} shrink-0">
            ${initials(p.displayName||p.username)}
          </div>

          <!-- Name + meta -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-headline font-bold text-sm ${p.isMe ? 'text-[#fe582c]' : ''} truncate">
                ${p.isMe ? 'Tu · ' : ''}${p.displayName||p.username}
              </span>
              ${p.isMe ? '<span class="text-[9px] font-black px-2 py-0.5 rounded-full bg-[#fe582c]/15 text-[#fe582c] uppercase tracking-wider">TU</span>' : ''}
            </div>
            <!-- XP bar -->
            <div class="flex items-center gap-2 mt-1.5">
              <div class="flex-1 h-1 bg-surface-container-high rounded-full overflow-hidden max-w-[100px]">
                <div class="h-full rounded-full transition-all duration-500
                  ${p.rank===1 ? 'bg-[#FFD700]' : p.isMe ? 'bg-[#fe582c]' : 'bg-surface-container-highest'}"
                  style="width:${xpPct}%"></div>
              </div>
              <span class="text-[10px] text-on-surface-variant">${fmtXP(p.xp)} XP</span>
            </div>
            <!-- Module dots -->
            <div class="flex items-center gap-1.5 mt-1.5">
              ${modDots}
              <span class="text-[10px] text-on-surface-variant ml-0.5">${p.moduliCompletati}/3 moduli</span>
            </div>
          </div>

          <!-- Right: streak -->
          <div class="shrink-0 text-right pl-2">
            <div class="flex items-center gap-1 justify-end">
              <span class="material-symbols-outlined icon-filled text-[#fe582c] text-sm">local_fire_department</span>
              <span class="font-headline font-bold text-sm">${p.streak}</span>
            </div>
            <p class="text-[9px] text-on-surface-variant">quiz</p>
          </div>
        </div>`;
      }).join('');

      // ── Stats bar ──
      const topXP   = lb[0]?.xp || 0;
      const totalUs = lb.length;
      const statsHTML = `
      <div class="grid grid-cols-3 gap-3 mb-4">
        <div class="bg-surface-container-low rounded-xl p-4 text-center border border-outline-variant/10">
          <p class="font-headline font-extrabold text-2xl">${totalUs}</p>
          <p class="text-[10px] text-on-surface-variant uppercase tracking-widest mt-0.5">Studenti</p>
        </div>
        <div class="bg-surface-container-low rounded-xl p-4 text-center border border-outline-variant/10">
          <p class="font-headline font-extrabold text-2xl">${fmtXP(topXP)}</p>
          <p class="text-[10px] text-on-surface-variant uppercase tracking-widest mt-0.5">XP Record</p>
        </div>
        <div class="bg-surface-container-low rounded-xl p-4 text-center border border-outline-variant/10">
          <p class="font-headline font-extrabold text-2xl">${me ? '#'+me.rank : '—'}</p>
          <p class="text-[10px] text-on-surface-variant uppercase tracking-widest mt-0.5">La tua posiz.</p>
        </div>
      </div>`;

      document.getElementById('lb-content').innerHTML = `
        ${podiumHTML}
        ${statsHTML}
        ${myBannerHTML}
        <div class="space-y-2">
          ${listHTML || '<p class="text-center text-on-surface-variant py-8">Nessun utente ancora.</p>'}
        </div>
      `;
    })
    .catch(() => {
      document.getElementById('lb-content').innerHTML =
        '<p class="text-center text-on-surface-variant py-10">Errore nel caricamento della classifica.</p>';
    });
}

// ─────────────────────────────────────────────
// STRATEGY
// ─────────────────────────────────────────────
function renderStrategy(el) {
  el.innerHTML = `
  <div class="space-y-2">
    <div class="mb-5">
      <span class="text-primary font-label text-[11px] font-bold uppercase tracking-[0.3em]">MATERIALE DI STUDIO</span>
      <h2 class="font-headline font-extrabold text-4xl tracking-tighter mt-1">STRATEGIA</h2>
      <p class="text-on-surface-variant text-sm mt-2">I framework chiave della Trilogia Underground. Studia prima di affrontare i quiz.</p>
    </div>
    ${STRATEGY_DATA.map(book => `
      <div class="mb-6">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background:${book.color}20">
            <span class="material-symbols-outlined text-lg" style="color:${book.color}">${book.icon}</span>
          </div>
          <h3 class="font-headline font-extrabold text-xl" style="color:${book.color}">${book.book}</h3>
        </div>
        <div class="space-y-2">
          ${book.items.map((item, idx) => `
            <div class="strat-card bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/10">
              <button class="w-full flex items-center gap-4 p-4 text-left" onclick="toggleStrat(this)">
                <div class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style="background:${book.color}15">
                  <span class="material-symbols-outlined text-lg" style="color:${book.color}">${item.icon}</span>
                </div>
                <div class="flex-1">
                  <div class="font-headline font-bold text-sm">${item.title}</div>
                  <div class="text-[11px] text-on-surface-variant">${item.sub}</div>
                </div>
                <span class="material-symbols-outlined strat-chevron text-on-surface-variant transition-transform duration-200">expand_more</span>
              </button>
              <div class="strat-body px-5 pb-5 text-sm text-on-surface-variant leading-relaxed">
                <div class="pt-3 border-t border-outline-variant/10">${item.body}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}
  </div>
  `;
}

window.toggleStrat = function(btn) {
  btn.closest('.strat-card').classList.toggle('open');
};

// ─────────────────────────────────────────────
// INIT  (called by auth.js after successful login)
// ─────────────────────────────────────────────
function initApp() {
  // Wire up bottom nav (safe to call multiple times — listeners deduplicated via clone)
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const fresh = btn.cloneNode(true);
    btn.parentNode.replaceChild(fresh, btn);
    fresh.addEventListener('click', () => {
      const t = fresh.dataset.nav;
      navigate(t === 'quiz' ? 'quiz-select' : t);
    });
  });
  refreshXPDisplay();
  navigate('dashboard');
}
