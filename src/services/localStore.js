const USERS_KEY = 'devops_portfolio_users';
const POSTS_KEY = 'devops_portfolio_posts';
const SESSION_KEY = 'devops_portfolio_session';

const defaultUsers = [
  {
    id: 'u-admin',
    name: 'Portfolio Admin',
    email: 'admin@devopsfolio.com',
    password: 'Admin@123',
    role: 'admin',
    createdAt: '2026-03-04T00:00:00.000Z'
  }
];

const defaultPosts = [
  {
    id: 'p-1',
    title: 'How I Designed a Frontend-Only DevOps Portfolio',
    excerpt: 'Building a polished React app with local data and production-style UI patterns.',
    content:
      'This portfolio demonstrates component architecture, routing, auth UX, and content workflows without a backend dependency.',
    tags: ['react', 'frontend', 'portfolio'],
    published: true,
    authorId: 'u-admin',
    authorName: 'Portfolio Admin',
    createdAt: '2026-03-04T01:00:00.000Z',
    updatedAt: '2026-03-04T01:00:00.000Z'
  },
  {
    id: 'p-2',
    title: 'Shipping UI Fast with Reusable Components',
    excerpt: 'A practical workflow to build pages quickly without repeating markup.',
    content:
      'I split the interface into composable page blocks and service modules to keep change velocity high as features grow.',
    tags: ['ui', 'components', 'react'],
    published: true,
    authorId: 'u-admin',
    authorName: 'Portfolio Admin',
    createdAt: '2026-03-04T02:00:00.000Z',
    updatedAt: '2026-03-04T02:00:00.000Z'
  }
];

function readJson(key, fallbackValue) {
  const raw = localStorage.getItem(key);
  if (!raw) {
    return fallbackValue;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    return fallbackValue;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureSeedData() {
  const users = readJson(USERS_KEY, null);
  if (!users || !Array.isArray(users) || users.length === 0) {
    writeJson(USERS_KEY, defaultUsers);
  }

  const posts = readJson(POSTS_KEY, null);
  if (!posts || !Array.isArray(posts) || posts.length === 0) {
    writeJson(POSTS_KEY, defaultPosts);
  }
}

function getUsers() {
  ensureSeedData();
  return readJson(USERS_KEY, []);
}

function saveUsers(users) {
  writeJson(USERS_KEY, users);
}

function getPosts() {
  ensureSeedData();
  return readJson(POSTS_KEY, []);
}

function savePosts(posts) {
  writeJson(POSTS_KEY, posts);
}

function getSession() {
  return readJson(SESSION_KEY, null);
}

function saveSession(session) {
  writeJson(SESSION_KEY, session);
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export {
  USERS_KEY,
  POSTS_KEY,
  SESSION_KEY,
  ensureSeedData,
  getUsers,
  saveUsers,
  getPosts,
  savePosts,
  getSession,
  saveSession,
  clearSession
};
