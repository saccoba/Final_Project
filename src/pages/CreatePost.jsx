import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../client'
import { getUserId } from '../utils/UserId'

function CreatePost() {
  const navigate = useNavigate()
  const userId = getUserId()

  const [formData, setFormData] = useState({
    title: '',
    content: '',
  })

  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }))
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      setImageFile(null)
      setImagePreview('')
      return
    }

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      event.target.value = ''
      return
    }

    const maximumFileSize = 5 * 1024 * 1024

    if (file.size > maximumFileSize) {
      alert('The image must be smaller than 5 MB.')
      event.target.value = ''
      return
    }

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const createPost = async (event) => {
    event.preventDefault()

    const trimmedTitle = formData.title.trim()

    if (!trimmedTitle) {
      alert('Please enter a title for the post.')
      return
    }

    setSubmitting(true)

    let imageUrl = ''

    try {
      if (imageFile) {
        const fileExtension =
          imageFile.name.split('.').pop()?.toLowerCase() || 'jpg'

        const fileName = `${crypto.randomUUID()}.${fileExtension}`
        const filePath = `posts/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('post-images')
          .upload(filePath, imageFile, {
            cacheControl: '3600',
            upsert: false,
          })

        if (uploadError) {
          throw uploadError
        }

        const { data: publicUrlData } = supabase.storage
          .from('post-images')
          .getPublicUrl(filePath)

        imageUrl = publicUrlData.publicUrl
      }

      const { data, error } = await supabase
        .from('posts')
        .insert([
          {
            title: trimmedTitle,
            content: formData.content.trim(),
            image_url: imageUrl,
            upvotes: 0,
            user_id: userId,
          },
        ])
        .select()
        .single()

      if (error) {
        throw error
      }

      navigate(`/posts/${data.id}`)
    } catch (error) {
      console.error('Create post error:', error)
      alert('The post could not be created. Check your database and storage settings.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="page-container">
      <section className="form-card">
        <h1>Create a Post</h1>

        <form className="post-form" onSubmit={createPost}>
          <div className="form-group">
            <label htmlFor="title">
              Post Title <span aria-hidden="true">*</span>
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter post title"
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
              placeholder="Enter post content..."
              rows="7"
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Upload Image</label>

            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />

            <small>Accepted image files up to 5 MB.</small>
          </div>

          {imagePreview && (
            <div className="image-preview-container">
              <img
                className="image-preview"
                src={imagePreview}
                alt="Selected upload preview"
              />
            </div>
          )}

          <button
            type="submit"
            className="primary-button"
            disabled={submitting}
          >
            {submitting ? 'Creating Post...' : 'Create Post'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default CreatePost