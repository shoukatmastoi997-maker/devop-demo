import { Link } from 'react-router-dom';

function PostCard({ post }) {
  return (
    <article className="card post-card">
      <div className="post-meta">
        <span>{post.authorName}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.excerpt || post.content.slice(0, 140)}</p>
      <div className="tags">
        {post.tags.map((tag) => (
          <span key={`${post.id}-${tag}`} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <Link to={`/blog/${post.id}`} className="link-arrow">
        Read article
      </Link>
    </article>
  );
}

export default PostCard;
