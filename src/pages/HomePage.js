function HomePage() {
  return (
    <section>
      <div className="hero card">
        <p className="eyebrow">Frontend Portfolio</p>
        <h1>DevOps Portfolio + Blog (React Only)</h1>
        <p>
          A complete React web app with routing, authentication UX, dashboard publishing flow, and blog pages,
          powered by browser local storage instead of a backend API.
        </p>
      </div>

      <div className="grid three">
        <article className="card">
          <h3>Portfolio UI</h3>
          <p>Responsive landing section with architecture story and production-style design system.</p>
        </article>
        <article className="card">
          <h3>Blog System</h3>
          <p>Create, list, view, and delete posts using React state + localStorage services.</p>
        </article>
        <article className="card">
          <h3>Auth UX</h3>
          <p>Register/login/logout flows with protected routes and persistent browser session.</p>
        </article>
      </div>

      <div className="card architecture-block">
        <h2>Deployment Mapping</h2>
        <pre>{`Users -> CloudFront -> Static React Frontend`}</pre>
      </div>
    </section>
  );
}

export default HomePage;
