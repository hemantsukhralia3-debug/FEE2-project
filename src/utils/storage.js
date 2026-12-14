// All browser storage lives here. Three kinds of keys:
//   users    -> everyone who signed up
//   session  -> who is logged in right now
//   chats_<id> -> one separate key per user, so chats never mix
const USERS_KEY = 'apu_users';
const SESSION_KEY = 'apu_session';
const THEME_KEY = 'apu_theme';

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked: ignore in a demo
  }
}

const chatsKey = (userId) => `apu_chats_${userId}`;

export function createChat() {
  return { id: String(Date.now() + Math.random()), title: 'New chat', messages: [] };
}

export function signUp({ username, email, password }) {
  const name = username.trim().toLowerCase();
  const mail = email.trim().toLowerCase();
  const users = read(USERS_KEY, []);

  if (users.some((u) => u.username === name || u.email === mail)) {
    return { ok: false, error: 'That username or email is already registered.' };
  }
  const user = { id: mail, username: name, email: mail, password };
  write(USERS_KEY, [...users, user]);
  return startSession(user);
}

export function logIn({ identifier, password }) {
  const id = identifier.trim().toLowerCase();
  const users = read(USERS_KEY, []);
  const user = users.find((u) => (u.email === id || u.username === id) && u.password === password);
  if (!user) return { ok: false, error: 'Wrong username, email or password.' };
  return startSession(user);
}

function startSession(user) {
  // never keep the password in the session
  const safeUser = { id: user.id, username: user.username, email: user.email };
  write(SESSION_KEY, safeUser);
  return { ok: true, user: safeUser };
}

export const getSession = () => read(SESSION_KEY, null);
export const logOut = () => localStorage.removeItem(SESSION_KEY);

export function loadChats(userId) {
  const saved = read(chatsKey(userId), []);
  return saved.length > 0 ? saved : [createChat()];
}
export const saveChats = (userId, chats) => write(chatsKey(userId), chats);

export const loadTheme = () => (localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light');
export const saveTheme = (theme) => localStorage.setItem(THEME_KEY, theme);
