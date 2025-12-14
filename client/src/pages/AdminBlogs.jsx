import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Plus, Trash2, Eye, EyeOff, Edit, Clock } from 'lucide-react'
import AdminLayout from '../components/AdminLayout'
import { adminAPI } from '../utils/api'

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState('')

  useEffect(() => {
    loadBlogs()
  }, [selectedStatus])

  const loadBlogs = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getBlogs(selectedStatus)
      setBlogs(response.data.data)
      setStats(response.data.stats)
    } catch (err) {
      console.error('Error loading blogs:', err)
    } finally {
      setLoading(false)
    }
  }

  const deleteBlog = async (id) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return

    try {
      await adminAPI.deleteBlog(id)
      loadBlogs()
    } catch (err) {
      console.error('Error deleting blog:', err)
    }
  }

  const togglePublish = async (blog) => {
    try {
      if (blog.status === 'published') {
        await adminAPI.unpublishBlog(blog.id)
      } else {
        await adminAPI.publishBlog(blog.id)
      }
      loadBlogs()
    } catch (err) {
      console.error('Error toggling publish status:', err)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-400" />
              Blog Management
            </h1>
            <p className="text-slate-400 mt-1">Create and manage blog posts</p>
          </div>
          <Link
            to="/admin/blogs/new"
            className="bg-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 font-semibold"
          >
            <Plus className="w-5 h-5" />
            New Blog Post
          </Link>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-4">
              <p className="text-slate-400 text-sm">Total Posts</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
            </div>
            <div className="bg-green-500/10 rounded-lg border border-green-500/30 p-4">
              <p className="text-green-400 text-sm">Published</p>
              <p className="text-2xl font-bold text-green-400 mt-1">{stats.published}</p>
            </div>
            <div className="bg-yellow-500/10 rounded-lg border border-yellow-500/30 p-4">
              <p className="text-yellow-400 text-sm">Drafts</p>
              <p className="text-2xl font-bold text-yellow-400 mt-1">{stats.draft}</p>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedStatus('')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedStatus === ''
                ? 'bg-primary text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedStatus('published')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedStatus === 'published'
                ? 'bg-primary text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Published
          </button>
          <button
            onClick={() => setSelectedStatus('draft')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedStatus === 'draft'
                ? 'bg-primary text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Drafts
          </button>
        </div>

        {/* Blogs List */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-slate-400">Loading blog posts...</div>
          ) : blogs.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              <p className="mb-4">No blog posts found</p>
              <Link
                to="/admin/blogs/new"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                <Plus className="w-5 h-5" />
                Create Your First Post
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-700">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="p-4 hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex gap-4">
                    {/* Featured Image */}
                    {blog.featured_image && (
                      <div className="w-32 h-24 flex-shrink-0 bg-slate-900 rounded-lg overflow-hidden">
                        <img
                          src={blog.featured_image}
                          alt={blog.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold text-white text-lg">{blog.title}</h3>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              blog.status === 'published'
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {blog.status}
                            </span>
                          </div>
                          <p className="text-sm text-slate-400 mt-1">{blog.excerpt}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {blog.published_at
                                ? new Date(blog.published_at).toLocaleDateString()
                                : 'Not published'}
                            </span>
                            <span className="bg-slate-700 px-2 py-1 rounded">
                              {blog.category}
                            </span>
                            {blog.tags?.length > 0 && (
                              <span>
                                {blog.tags.slice(0, 2).join(', ')}
                                {blog.tags.length > 2 && ` +${blog.tags.length - 2}`}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/admin/blogs/edit/${blog.id}`}
                            className="text-blue-400 hover:text-blue-300 p-2"
                            title="Edit"
                          >
                            <Edit className="w-5 h-5" />
                          </Link>
                          <button
                            onClick={() => togglePublish(blog)}
                            className={`p-2 ${
                              blog.status === 'published'
                                ? 'text-yellow-400 hover:text-yellow-300'
                                : 'text-green-400 hover:text-green-300'
                            }`}
                            title={blog.status === 'published' ? 'Unpublish' : 'Publish'}
                          >
                            {blog.status === 'published' ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                          <button
                            onClick={() => deleteBlog(blog.id)}
                            className="text-red-400 hover:text-red-300 p-2"
                            title="Delete"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminBlogs
