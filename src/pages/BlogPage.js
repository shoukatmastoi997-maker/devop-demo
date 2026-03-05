import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/postService';

function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadPosts();
  }, []);

  return (
    <section>
      <h1>Engineering Blog</h1>
      <p className="muted">Operational stories, system design notes, and automation walkthroughs.</p>

      {error ? <p className="error">{error}</p> : null}

      <div className="grid two">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {!error && posts.length === 0 ? <p>No posts available.</p> : null}
    </section>
  );
}

export default BlogPage;
