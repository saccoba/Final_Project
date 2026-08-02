import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../client'

function EditPost() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: '',
  })

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase
        .from('Posts')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Fetch post error:', error)
        alert('The post could not be loaded.')
        navigate('/posts')
        return
      }

      setFormData({
        title: data.title || '',
        content: data.content || '',
        image_url: data.image_url || '',
      })

      setLoading(false)
    }

    fetchPost()
  }, [id, navigate])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }))
  }

  const updatePost = async (event) => {
    event.preventDefault()

    const trimmedTitle = formData.title.trim()

    if (!trimmedTitle) {
      alert('Please enter a title for the post.')
      return
    }

    setSubmitting(true)

    const { error } = await supabase
      .from('Posts')
      .update({
        title: trimmedTitle,
        content: formData.content.trim(),
        image_url: formData.image_url.trim(),
      })
      .eq('id', id)

    setSubmitting(false)

    if (error) {
      console.error('Update post error:', error)
      alert('The post could not be updated.')
      return
    }

    navigate(`/posts/${id}`)
  }

  const deletePost = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?'
    )

    if (!confirmed) {
      return
    }

    const { error: commentError } = await supabase
      .from('Comments')
      .delete()
      .eq('post_id', id)

    if (commentError) {
      console.error('Delete comments error:', commentError)
    }

    const { error: postError } = await supabase
      .from('Posts')
      .delete()
      .eq('id', id)

    if (postError) {
      console.error('Delete post error:', postError)
      alert('The post could not be deleted.')
      return
    }

    navigate('/posts')
  }

  if (loading) {
    return (
      <main className="page-container">
        <p>Loading post...</p>
      </main>
    )
  }

  return (
    <main className="page-container">
      <section className="form-card">
        <h1>Edit Post</h1>

        <form className="post-form" onSubmit={updatePost}>
          <div className="form-group">
            <label htmlFor="title">Post Title</label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Post Content</label>

            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="7"
            />
          </div>

          <div className="form-group">
            <label htmlFor="image_url">
              External Image URL
            </label>

            <input
              id="image_url"
              name="image_url"
              type="url"
              value={formData.image_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="form-actions">
            <button
              className="primary-button"
              type="submit"
              disabled={submitting}
            >
              {submitting ? 'Updating Post...' : 'Update Post'}
            </button>

            <button
              className="delete-button"
              type="button"
              onClick={deletePost}
            >
              Delete Post
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default EditPost