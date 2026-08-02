function PostForm({
  formData,
  setFormData,
  onSubmit,
  buttonText,
}) {
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  return (
    <form className="post-form" onSubmit={onSubmit}>
      <label htmlFor="title">Post Title *</label>

      <input
        id="title"
        name="title"
        type="text"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <label htmlFor="content">Content</label>

      <textarea
        id="content"
        name="content"
        rows="6"
        value={formData.content}
        onChange={handleChange}
      />

      <label htmlFor="image_url">Image URL</label>

      <input
        id="image_url"
        name="image_url"
        type="url"
        value={formData.image_url}
        onChange={handleChange}
        placeholder="https://example.com/image.jpg"
      />

      <button className="submit-button" type="submit">
        {buttonText}
      </button>
    </form>
  )
}

export default PostForm