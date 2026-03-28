// ─────────────────────────────────────────────
// AUTH  –  token management + login/register/logout
// ─────────────────────────────────────────────

function getToken()    { return localStorage.getItem('fha_token'); }
function setToken(t)   { localStorage.setItem('fha_token', t); }
function clearToken()  { localStorage.removeItem('fha_token'); }

async function apiFetch(path, opts = {}) {
  const token   = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(opts.headers || {}),
  };
  return fetch(path, { ...opts, headers });
}

// ── Tab switcher ──
function showAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('form-login').classList.toggle('hidden', !isLogin);
  document.getElementById('form-register').classList.toggle('hidden',  isLogin);

  const tLogin = document.getElementById('tab-login');
  const tReg   = document.getElementById('tab-register');

  tLogin.classList.toggle('bg-surface-container-high', isLogin);
  tLogin.classList.toggle('text-on-surface',           isLogin);
  tLogin.classList.toggle('text-on-surface-variant',  !isLogin);

  tReg.classList.toggle('bg-surface-container-high', !isLogin);
  tReg.classList.toggle('text-on-surface',           !isLogin);
  tReg.classList.toggle('text-on-surface-variant',    isLogin);
}

// ── Login ──
async function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const errEl    = document.getElementById('login-error');
  const btn      = document.getElementById('login-btn');

  errEl.textContent = '';
  btn.disabled = true;

  try {
    const res  = await apiFetch('/api/login', { method: 'POST', body: JSON.stringify({ username, password }) });
    const data = await res.json();
    if (!res.ok) { errEl.textContent = data.error || 'Errore di accesso.'; return; }
    setToken(data.token);
    bootApp(data.user);
  } catch {
    errEl.textContent = 'Errore di rete. Riprova.';
  } finally {
    btn.disabled = false;
  }
}

// ── Register ──
async function handleRegister(event) {
  event.preventDefault();
  const displayName = document.getElementById('reg-displayname').value.trim();
  const username    = document.getElementById('reg-username').value.trim();
  const password    = document.getElementById('reg-password').value;
  const errEl       = document.getElementById('reg-error');
  const btn         = document.getElementById('reg-btn');

  errEl.textContent = '';
  btn.disabled = true;

  try {
    const res  = await apiFetch('/api/register', { method: 'POST', body: JSON.stringify({ username, password, displayName }) });
    const data = await res.json();
    if (!res.ok) { errEl.textContent = data.error || 'Errore di registrazione.'; return; }
    setToken(data.token);
    bootApp(data.user);
  } catch {
    errEl.textContent = 'Errore di rete. Riprova.';
  } finally {
    btn.disabled = false;
  }
}

// ── Logout ──
function handleLogout() {
  clearToken();
  document.getElementById('user-menu').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('active');
  document.getElementById('auth-screen').classList.add('active');
  // Reset state
  if (typeof S !== 'undefined') {
    S.xp = 0; S.streak = 0;
    S.progress = {
      dotcom:  { perfectStreak: 0, usedInSeq: [] },
      expert:  { perfectStreak: 0, usedInSeq: [] },
      traffic: { perfectStreak: 0, usedInSeq: [] },
    };
  }
  // Reset form fields
  document.getElementById('login-username').value = '';
  document.getElementById('login-password').value = '';
  document.getElementById('login-error').textContent = '';
  showAuthTab('login');
}

// ── User menu toggle ──
function toggleUserMenu() {
  document.getElementById('user-menu').classList.toggle('hidden');
}
document.addEventListener('click', e => {
  const menu = document.getElementById('user-menu');
  const btn  = document.getElementById('user-avatar-btn');
  if (menu && btn && !menu.contains(e.target) && !btn.contains(e.target)) {
    menu.classList.add('hidden');
  }
});

// ── Boot the app once a user is authenticated ──
function bootApp(user) {
  // Sync S from server data
  if (typeof S !== 'undefined') {
    S.xp      = user.xp || 0;
    S.streak  = user.streak || 0;
    S.progress = user.progress || {
      dotcom:  { perfectStreak: 0, usedInSeq: [] },
      expert:  { perfectStreak: 0, usedInSeq: [] },
      traffic: { perfectStreak: 0, usedInSeq: [] },
    };
  }

  // Update header
  document.getElementById('user-menu-name').textContent     = user.displayName || user.username;
  document.getElementById('user-menu-username').textContent = '@' + user.username;

  // Switch screens
  document.getElementById('auth-screen').classList.remove('active');
  document.getElementById('app-shell').classList.add('active');

  if (typeof initApp === 'function') initApp();
}

// ── Auto-login on page load ──
document.addEventListener('DOMContentLoaded', async () => {
  const token = getToken();
  if (token) {
    try {
      const res = await apiFetch('/api/me');
      if (res.ok) {
        const data = await res.json();
        bootApp(data.user);
        return;
      }
    } catch {}
    clearToken();
  }
  // No valid token — auth screen is already visible
});
