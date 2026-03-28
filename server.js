const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const fs      = require('fs');
const path    = require('path');

const app    = express();
const PORT   = 3456;
const SECRET = 'fha_jwt_secret_2024';
const DB     = path.join(__dirname, 'data', 'users.json');

// ── Ensure data dir ──
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}
if (!fs.existsSync(DB)) {
  fs.writeFileSync(DB, JSON.stringify({ users: [] }, null, 2));
}

// ── Helpers ──
function readDB() {
  return JSON.parse(fs.readFileSync(DB, 'utf-8'));
}
function writeDB(data) {
  fs.writeFileSync(DB, JSON.stringify(data, null, 2));
}

const defaultProgress = () => ({
  xp: 0,
  streak: 0,
  progress: {
    dotcom:  { perfectStreak: 0, usedInSeq: [] },
    expert:  { perfectStreak: 0, usedInSeq: [] },
    traffic: { perfectStreak: 0, usedInSeq: [] },
  },
  lastSeen: new Date().toISOString(),
});

function publicUser(u) {
  return {
    id:          u.id,
    username:    u.username,
    displayName: u.displayName,
    xp:          u.xp || 0,
    streak:      u.streak || 0,
    progress:    u.progress || {},
    createdAt:   u.createdAt,
  };
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Non autenticato' });
  const token = header.split(' ')[1];
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Token non valido' });
  }
}

// ── Middleware ──
app.use(express.json());
app.use(express.static(__dirname));  // serve index.html + css/js

// ── REGISTER ──
app.post('/api/register', async (req, res) => {
  const { username, password, displayName } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username e password obbligatori' });
  if (username.length < 3)    return res.status(400).json({ error: 'Username minimo 3 caratteri' });
  if (password.length < 4)    return res.status(400).json({ error: 'Password minimo 4 caratteri' });

  const db = readDB();
  if (db.users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
    return res.status(409).json({ error: 'Username già in uso' });
  }

  const hash = await bcrypt.hash(password, 10);
  const user = {
    id: Date.now().toString(),
    username: username.toLowerCase().trim(),
    displayName: (displayName || username).trim(),
    password: hash,
    createdAt: new Date().toISOString(),
    ...defaultProgress(),
  };
  db.users.push(user);
  writeDB(db);

  const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '30d' });
  res.json({ token, user: publicUser(user) });
});

// ── LOGIN ──
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Compila tutti i campi' });

  const db   = readDB();
  const user = db.users.find(u => u.username === username.toLowerCase().trim());
  if (!user) return res.status(401).json({ error: 'Username o password errati' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: 'Username o password errati' });

  user.lastSeen = new Date().toISOString();
  writeDB(db);

  const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '30d' });
  res.json({ token, user: publicUser(user) });
});

// ── GET /api/me ──
app.get('/api/me', authMiddleware, (req, res) => {
  const db   = readDB();
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'Utente non trovato' });
  res.json({ user: publicUser(user) });
});

// ── SAVE PROGRESS ──
app.post('/api/progress', authMiddleware, (req, res) => {
  const { xp, streak, progress } = req.body;
  const db   = readDB();
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'Utente non trovato' });

  if (xp       !== undefined) user.xp       = xp;
  if (streak   !== undefined) user.streak   = streak;
  if (progress !== undefined) user.progress = progress;
  user.lastSeen = new Date().toISOString();
  writeDB(db);
  res.json({ ok: true });
});

// ── LEADERBOARD ──
app.get('/api/leaderboard', authMiddleware, (req, res) => {
  const db = readDB();
  const list = db.users
    .map(u => ({
      id:          u.id,
      displayName: u.displayName,
      username:    u.username,
      xp:          u.xp || 0,
      streak:      u.streak || 0,
      moduliCompletati: Object.values(u.progress || {}).filter(m => m.perfectStreak >= 5).length,
      progress:    u.progress || {},
      isMe:        u.id === req.user.id,
    }))
    .sort((a, b) => b.xp - a.xp || b.moduliCompletati - a.moduliCompletati)
    .map((u, i) => ({ ...u, rank: i + 1 }));

  res.json({ leaderboard: list });
});

// ── START ──
app.listen(PORT, () => {
  console.log(`\n🚀  Funnel Hackers Academy`);
  console.log(`    http://localhost:${PORT}\n`);
});
