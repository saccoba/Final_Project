import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../client'

function PostDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submittingComment, setSubmittingComment] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const fetchPostDetails = async () => {
      setLoading(true)
      setErrorMessage('')

      const { data: postData, error: postError } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single()


      if (postError) {
        console.error(postError)
        setErrorMessage('Failed to fetch post details.')
      } else {
        setPost(postData)
      }

      const { data: commentsData, error: commentsError } = await supabase
        .from('comments')
        .select('*')
        .eq('post_id', id)
        .order('created_at', { ascending: true })

      if (commentsError) {
        console.error(commentsError, commentError)
      }

      setPost(postData)
      setComments(commentsData || [])
      setLoading(false)
    }

    fetchPostDetails()
  }, [id])

  const handleUpvote = async () => {
    if (!post) return

    const updateUpvotes = (post.upvotes || 0) + 1

    const { error } = await supabase
      .from('posts')
      .update({ upvotes: updateUpvotes })
      .eq('id', post.id)

    if (error) {
      console.error('Upvote error:', error)
      setErrorMessage('Failed to upvote post.')
      return
    }

    setPost({ ...post, upvotes: updateUpvotes })
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault()

    const trimmedComment = newComment.trim()

    if (!trimmedComment) {
      return
    }

    setSubmittingComment(true)
    setErrorMessage('')

    const { data, error } = await supabase
      .from('comments')
      .insert([{ post_id: Number(id), comment: trimmedComment }])
      .select()
      .single()

    if (error) {
      console.error('Comment submission error:', error)
      setErrorMessage('Failed to submit comment.')
    } else {
      setComments((currentComments) => [...currentComments, data])
      setNewComment('')
    }

    setSubmittingComment(false)
  }

  const handleDeletePost = async () => {
    const shouldDelete = window.confirm('Are you sure you want to delete this post?')

    if (!shouldDelete) {
      return
    }

    const { error: commentError } = await supabase
      .from('comments')
      .delete()
      .eq('post_id', id)

    if (commentError) {
      console.error('Error deleting comments:', commentError)
    }

    const { error: postError } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)

    if (postError) {
      console.error('Post deletion error:', postError)
      setErrorMessage('Failed to delete post.')
      return
    }

    navigate('/posts')
  }

  if (loading) {
    return (
      <main className="page-container">
        <p>Loading post details...</p>
      </main>
    )
  }

  if (!post) {
    return (
      <main className="page-container">
        <p>Post not found.</p>
      </main>
    )
  }

  const createdDate = new Date(post.created_at).toLocaleString()

  return (
    <main className="page-container">
      <article className="details-card">
        <p className="post-time">{createdDate}</p>
        
        <h1>{post.title}</h1>

        {post.content && <p>{post.content}</p>}

        {post.image_url && (
          <img
            className="post-image"
            src={post.image_url}
            alt={post.title}
          />
        )}

        <div className="post-actions">
          <button 
          type="button"
          className="primary-button"
          onClick={handleUpvote}>👍 Upvote ({post.upvotes || 0})</button>

          <Link 
          className="secondary-button"
          to={`/edit/${post.id}`}>

            Edit Post
          </Link>

          <button
          type="button"
          className="delete-button"
          onClick={handleDeletePost}>
            Delete Post
          </button>
        </div>

        <section className="comments-section">
          <h2>Comments</h2>

          <form 
            className="comment-form"
            onSubmit={handleCommentSubmit}>

              <label htmlFor="comment">Add a Comment:</label>

              <textarea
                id="comment"
                value={newComment}
                onChange={(event) => setNewComment(event.target.value)}
                placeholder="Write your comment here..."
                rows="4"
              />

              <button
                type="submit"
                className="primary-button"
                disabled={submittingComment}>
                  {submittingComment ? 'Adding Comment...' : 'Add Comment'}
                </button>
          </form>

          {errorMessage && <p className="error-message">{errorMessage}</p>}
          {comments.length === 0 ? (
            <p>No comments yet. Be the first to comment!</p>
          ) : (
            <div className="comments-list">
              {comments.map((comment) => (
                <article
                  className="comment-card"
                  key={comment.id}>

                  <p>{comment.comment}</p>

                  <small>
                    {new Date(comment.created_at).toLocaleString()}
                  </small>
                </article>
              ))}
            </div>
          )}
        </section>
      </article>
    </main>
  )
}

export default PostDetails