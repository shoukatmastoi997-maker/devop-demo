import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deletePost, getMyPosts } from '../services/postService';

function DashboardPage() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  async function loadMyPosts() {
    try {
      const data = await getMyPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadMyPosts();
  }, []);

  async function onDelete(postId) {
    try {
      await deletePost(postId);
      await loadMyPosts();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <div className="dashboard-head">
        <h1>My Dashboard</h1>
        <Link className="btn" to="/dashboard/new-post">
          New Post
        </Link>
      </div>

      {error ? <p className="error">{error}</p> : null}

      <div className="grid two">
        {posts.map((post) => (
          <article key={post.id} className="card">
            <h3>{post.title}</h3>
            <p className="muted">{new Date(post.createdAt).toLocaleString()}</p>
            <p>{post.excerpt || post.content.slice(0, 140)}</p>
            <Link className="link-arrow" to={`/blog/${post.id}`}>
              View published page
            </Link>
            <button type="button" className="btn btn-ghost" onClick={() => onDelete(post.id)}>
              Delete
            </button>
          </article>
        ))}
      </div>

      {!error && posts.length === 0 ? <p>You have not created posts yet.</p> : null}
    </section>
  );
}

export default DashboardPage;
