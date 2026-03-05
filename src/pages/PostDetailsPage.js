import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getPostById } from '../services/postService';

function PostDetailsPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadPost() {
      try {
        const data = await getPostById(id);
        setPost(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadPost();
  }, [id]);

  if (error) {
    return (
      <section>
        <p className="error">{error}</p>
        <Link to="/blog" className="link-arrow">
          Back to blog
        </Link>
      </section>
    );
  }

  if (!post) {
    return <p>Loading post...</p>;
  }

  return (
    <article className="card detail-card">
      <p className="eyebrow">{new Date(post.createdAt).toLocaleDateString()}</p>
      <h1>{post.title}</h1>
      <p className="muted">By {post.authorName}</p>
      <p>{post.content}</p>
      <div className="tags">
        {post.tags.map((tag) => (
          <span key={`${post.id}-${tag}`} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default PostDetailsPage;
