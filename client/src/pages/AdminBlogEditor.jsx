import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Save, X, Eye, Upload, Image as ImageIcon } from 'lucide-react'
import AdminLayout from '../components/AdminLayout'
import { adminAPI } from '../utils/api'

const AdminBlogEditor = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditMode = !!id && id !== 'new'

  const [loading, setLoading] = useState(isEditMode)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tags: [],
    status: 'draft',
  })
  const [tagInput, setTagInput] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [removeImage, setRemoveImage] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (isEditMode) {
      loadBlog()
    }
  }, [id])

  const loadBlog = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getBlog(id)
      const blog = response.data
      setFormData({
        title: blog.title,
        excerpt: blog.excerpt,
        content: blog.content,
        category: blog.category,
        tags: blog.tags || [],
        status: blog.status,
      })
      if (blog.featured_image) {
        setImagePreview(blog.featured_image)
      }
    } catch (err) {
      setError('Failed to load blog post')
      console.error('Error loading blog:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Check file size (2MB = 2 * 1024 * 1024 bytes)
    const maxSize = 2 * 1024 * 1024
    if (file.size > maxSize) {
      setError('Image size must be less than 2MB')
      e.target.value = '' // Reset input
      return
    }

    // Check if it's an image
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file')
      e.target.value = ''
      return
    }

    // Check dimensions
    const img = new Image()
    const objectUrl = URL.createObjectURL(file)

    img.onload = () => {
      URL.revokeObjectURL(objectUrl)

      // Recommended dimensions
      const minWidth = 800
      const minHeight = 400
      const maxWidth = 2400
      const maxHeight = 1400

      if (img.width < minWidth || img.height < minHeight) {
        setError(`Image dimensions too small. Minimum: ${minWidth}x${minHeight}px. Your image: ${img.width}x${img.height}px`)
        e.target.value = ''
        return
      }

      if (img.width > maxWidth || img.height > maxHeight) {
        setError(`Image dimensions too large. Maximum: ${maxWidth}x${maxHeight}px. Your image: ${img.width}x${img.height}px`)
        e.target.value = ''
        return
      }

      // If all checks pass, set the image
      setError(null)
      setImageFile(file)
      setRemoveImage(false)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }

    img.src = objectUrl
  }

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }))
      setTagInput('')
    }
  }

  const removeTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }))
  }

  const handleSubmit = async (e, status = formData.status) => {
    e.preventDefault()
    setError(null)
    setSaving(true)

    try {
      const data = new FormData()
      data.append('title', formData.title)
      data.append('excerpt', formData.excerpt)
      data.append('content', formData.content)
      data.append('category', formData.category)
      data.append('status', status)

      formData.tags.forEach((tag, index) => {
        data.append(`tags[${index}]`, tag)
      })

      if (imageFile) {
        data.append('featured_image', imageFile)
      } else if (removeImage) {
        data.append('remove_image', '1')
      }

      if (isEditMode) {
        await adminAPI.updateBlog(id, data)
      } else {
        await adminAPI.createBlog(data)
      }

      navigate('/admin/blogs')
    } catch (err) {
      setError(err.message || 'Failed to save blog post')
      console.error('Error saving blog:', err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-white">Loading blog post...</div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-white">
            {isEditMode ? 'Edit Blog Post' : 'Create New Blog Post'}
          </h1>
          <button
            onClick={() => navigate('/admin/blogs')}
            className="text-slate-400 hover:text-white flex items-center gap-2"
          >
            <X className="w-5 h-5" />
            Cancel
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 rounded-lg p-4">
            <p className="text-red-300">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-2">
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter blog post title..."
            />
          </div>

          {/* Excerpt */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <label htmlFor="excerpt" className="block text-sm font-medium text-slate-300 mb-2">
              Excerpt *
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              required
              rows={3}
              maxLength={500}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Brief summary of your blog post (max 500 characters)..."
            />
            <p className="text-xs text-slate-500 mt-2">{formData.excerpt.length}/500</p>
          </div>

          {/* Featured Image */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Featured Image
            </label>
            {imagePreview && (
              <div className="mb-4 relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImageFile(null)
                    setImagePreview(null)
                    setRemoveImage(true)
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
                  title="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            <label className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-400 hover:text-white cursor-pointer transition-colors">
              <Upload className="w-5 h-5" />
              {imagePreview ? 'Change Image' : 'Upload Image'}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
            <div className="mt-2 text-xs text-slate-500 space-y-1">
              <p><strong>Requirements:</strong></p>
              <p>• File size: Maximum 2MB</p>
              <p>• Dimensions: 800x400px to 2400x1400px</p>
              <p>• Recommended: 1200x630px (optimal for social sharing)</p>
              <p>• Format: JPG, PNG, or WebP</p>
            </div>
          </div>

          {/* Content Editor */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <label htmlFor="content" className="block text-sm font-medium text-slate-300 mb-2">
              Content * (Markdown supported)
            </label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
              rows={20}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary resize-y font-mono text-sm"
              placeholder="Write your blog post content here... You can use Markdown formatting."
            />
            <div className="mt-2 text-xs text-slate-500">
              <p className="mb-1">Markdown tips:</p>
              <ul className="space-y-1 ml-4">
                <li># Heading 1, ## Heading 2, ### Heading 3</li>
                <li>**bold text** or *italic text*</li>
                <li>[link text](url) for links</li>
                <li>- or * for bullet lists</li>
              </ul>
            </div>
          </div>

          {/* Category & Tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-2">
                Category *
              </label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Technology, Business"
              />
            </div>

            {/* Tags */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Tags
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Add a tag..."
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="bg-primary text-white px-4 py-2 rounded-lg hover:opacity-90"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-900 border border-slate-700 px-3 py-1 rounded-full text-sm text-slate-300 flex items-center gap-2"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="text-slate-500 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-400">
                Current status: <span className={`font-medium ${
                  formData.status === 'published' ? 'text-green-400' : 'text-yellow-400'
                }`}>
                  {formData.status}
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e, 'draft')}
                  disabled={saving}
                  className="bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-600 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Save as Draft
                </button>
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e, 'published')}
                  disabled={saving}
                  className="bg-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2 font-semibold"
                >
                  <Eye className="w-5 h-5" />
                  {formData.status === 'published' ? 'Update & Publish' : 'Publish'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}

export default AdminBlogEditor
