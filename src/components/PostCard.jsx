import { Link } from 'react-router-dom'

function PostCard({ post, showFullFeed = false }) {
  const createdDate = new Date(post.created_at).toLocaleString()

  return (
    <article className="post-card">
      <div className="post-card-header">
        <span
          className={`post-flag flag-${(
            post.flag || 'Discussion'
          ).toLowerCase()}`}
        >
          {post.flag || 'Discussion'}
        </span>

        <span className="post-time">{createdDate}</span>
      </div>

      <Link to={`/posts/${post.id}`}>
        <h2>{post.title}</h2>
      </Link>

      <p className="post-author">
        Posted by User {post.user_id?.slice(0, 8) || 'Guest'}
      </p>

      {showFullFeed && post.content && (
        <p className="post-preview">
          {post.content.length > 180
            ? `${post.content.slice(0, 180)}...`
            : post.content}
        </p>
      )}

      {showFullFeed && post.image_url && (
        <img
          className="feed-post-image"
          src={post.image_url}
          alt={post.title}
          loading="lazy"
        />
      )}

      <div className="post-card-footer">
        <span>👍 {post.upvotes || 0}</span>
        <span>💬 {post.comment_count || 0}</span>
        <Link to={`/posts/${post.id}`}>
          View discussion →
        </Link>
      </div>
    </article>
  )
}

export default PostCard