import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../services/postService';

function NewPostPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    tags: '',
    published: true
  });
  const [error, setError] = useState('');

  function onChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      await createPost(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-wrap">
      <form className="card auth-card wide" onSubmit={onSubmit}>
        <h1>Create Post</h1>
        {error ? <p className="error">{error}</p> : null}

        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={form.title} onChange={onChange} required />

        <label htmlFor="excerpt">Excerpt</label>
        <input id="excerpt" name="excerpt" value={form.excerpt} onChange={onChange} />

        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          value={form.content}
          onChange={onChange}
          rows={8}
          required
        />

        <label htmlFor="tags">Tags (comma separated)</label>
        <input id="tags" name="tags" value={form.tags} onChange={onChange} />

        <label className="checkbox-row" htmlFor="published">
          <input
            id="published"
            name="published"
            type="checkbox"
            checked={form.published}
            onChange={onChange}
          />
          Publish immediately
        </label>

        <button type="submit" className="btn full">
          Save Post
        </button>
      </form>
    </section>
  );
}

export default NewPostPage;
