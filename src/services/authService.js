import {
  clearSession,
  ensureSeedData,
  getSession,
  getUsers,
  saveSession,
  saveUsers
} from './localStore';

function createToken(userId) {
  return `local-token-${userId}-${Date.now()}`;
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role || 'user',
    createdAt: user.createdAt
  };
}

function getToken() {
  ensureSeedData();
  const session = getSession();
  return session?.token || null;
}

function setToken(token) {
  if (!token) {
    clearSession();
    return;
  }

  const existing = getSession();
  if (existing) {
    saveSession({ ...existing, token });
  }
}

function authHeaders() {
  return {};
}

async function login(payload) {
  ensureSeedData();
  const email = String(payload.email || '').trim().toLowerCase();
  const password = String(payload.password || '');

  if (!email || !password) {
    throw new Error('Email and password are required');
  }

  const users = getUsers();
  const user = users.find((item) => item.email === email && item.password === password);

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const token = createToken(user.id);
  saveSession({ token, userId: user.id });

  return {
    user: sanitizeUser(user),
    token
  };
}

async function register(payload) {
  ensureSeedData();

  const name = String(payload.name || '').trim();
  const email = String(payload.email || '').trim().toLowerCase();
  const password = String(payload.password || '');

  if (!name || !email || !password) {
    throw new Error('Name, email, and password are required');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  const users = getUsers();
  const existing = users.find((item) => item.email === email);
  if (existing) {
    throw new Error('Email already in use');
  }

  const user = {
    id: `u-${Date.now()}`,
    name,
    email,
    password,
    role: 'user',
    createdAt: new Date().toISOString()
  };

  users.push(user);
  saveUsers(users);

  const token = createToken(user.id);
  saveSession({ token, userId: user.id });

  return {
    user: sanitizeUser(user),
    token
  };
}

function logout() {
  clearSession();
}

async function getMe() {
  ensureSeedData();
  const session = getSession();

  if (!session?.userId) {
    throw new Error('Not authenticated');
  }

  const users = getUsers();
  const user = users.find((item) => item.id === session.userId);

  if (!user) {
    clearSession();
    throw new Error('Session expired');
  }

  return sanitizeUser(user);
}

function getCurrentUser() {
  const session = getSession();
  if (!session?.userId) {
    return null;
  }

  const users = getUsers();
  const user = users.find((item) => item.id === session.userId);
  return user ? sanitizeUser(user) : null;
}

export { getToken, setToken, authHeaders, login, register, logout, getMe, getCurrentUser };
