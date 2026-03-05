import { getCurrentUser } from './authService';
import { ensureSeedData, getPosts as readPosts, savePosts } from './localStore';

function sortByDateDesc(posts) {
  return [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function parseTags(tagsInput) {
  if (Array.isArray(tagsInput)) {
    return tagsInput.map((item) => String(item).trim()).filter(Boolean);
  }

  return String(tagsInput || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

async function getPosts() {
  ensureSeedData();
  const posts = readPosts().filter((post) => post.published);
  return sortByDateDesc(posts);
}

async function getMyPosts() {
  ensureSeedData();
  const currentUser = getCurrentUser();
  if (!currentUser) {
    throw new Error('Login required');
  }

  const posts = readPosts().filter((post) => post.authorId === currentUser.id);
  return sortByDateDesc(posts);
}

async function getPostById(id) {
  ensureSeedData();
  const currentUser = getCurrentUser();
  const post = readPosts().find((item) => item.id === String(id));

  if (!post) {
    throw new Error('Post not found');
  }

  if (!post.published && (!currentUser || currentUser.id !== post.authorId)) {
    throw new Error('Post not found');
  }

  return post;
}

async function createPost(payload) {
  ensureSeedData();
  const currentUser = getCurrentUser();

  if (!currentUser) {
    throw new Error('Login required');
  }

  const title = String(payload.title || '').trim();
  const content = String(payload.content || '').trim();

  if (!title || !content) {
    throw new Error('Title and content are required');
  }

  const newPost = {
    id: `p-${Date.now()}`,
    title,
    excerpt: String(payload.excerpt || '').trim(),
    content,
    tags: parseTags(payload.tags),
    published: payload.published !== false,
    authorId: currentUser.id,
    authorName: currentUser.name,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const posts = readPosts();
  posts.push(newPost);
  savePosts(posts);

  return newPost;
}

async function updatePost(id, payload) {
  ensureSeedData();
  const currentUser = getCurrentUser();

  if (!currentUser) {
    throw new Error('Login required');
  }

  const posts = readPosts();
  const index = posts.findIndex((item) => item.id === String(id));

  if (index < 0) {
    throw new Error('Post not found');
  }

  if (posts[index].authorId !== currentUser.id) {
    throw new Error('Not authorized');
  }

  posts[index] = {
    ...posts[index],
    title: String(payload.title || posts[index].title).trim(),
    excerpt: String(payload.excerpt || posts[index].excerpt).trim(),
    content: String(payload.content || posts[index].content).trim(),
    tags: payload.tags ? parseTags(payload.tags) : posts[index].tags,
    published: typeof payload.published === 'boolean' ? payload.published : posts[index].published,
    updatedAt: new Date().toISOString()
  };

  savePosts(posts);
  return posts[index];
}

async function deletePost(id) {
  ensureSeedData();
  const currentUser = getCurrentUser();

  if (!currentUser) {
    throw new Error('Login required');
  }

  const posts = readPosts();
  const post = posts.find((item) => item.id === String(id));

  if (!post) {
    throw new Error('Post not found');
  }

  if (post.authorId !== currentUser.id) {
    throw new Error('Not authorized');
  }

  const updated = posts.filter((item) => item.id !== String(id));
  savePosts(updated);
}

export { getPosts, getMyPosts, getPostById, createPost, updatePost, deletePost };
