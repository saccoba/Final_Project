import { Link } from 'react-router-dom'

function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">
            Learn. Share. Connect
          </span>

      <h1>Welcome to TechConnect Hub</h1>

      <p>
         Share your ideas, ask questions, and join discussions with the
        community. Create posts, browse the latest discussions, upvote your
        favorite posts, and leave comments.
      </p>

      <div className="home-buttons">
        <Link className="primary-button" to="/create">
          Start Discussion
        </Link>

        <Link className="secondary-button" to="/posts">
          View Posts
        </Link>
        </div>
      </div>
      </section>

      <section className="feature-grid page-container">
        <article className="feature-card">
          <span className="feature-icon">💬</span>
          <h2>Start Discussions</h2>
          <p>
            Ask questions, share ideas, and receive feedback from the
            community.
          </p>
        </article>

        <article className="feature-card">
          <span className="feature-icon">🚀</span>
          <h2>Share Projects</h2>
          <p>
            Upload images, share videos, and showcase what you are
            building.
          </p>
        </article>

        <article className="feature-card">
          <span className="feature-icon">🤝</span>
          <h2>Connect and Learn</h2>
          <p>
            Comment, upvote, repost, and learn from other community
            members.
          </p>
        </article>
      </section>
    </main>
  )
}

export default Home