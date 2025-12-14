import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Calendar, User, ArrowLeft, Clock } from "lucide-react"
import Hero from "../components/Hero"
import { getBlogBySlug } from "../utils/api"

const BlogDetail = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true)
        const response = await getBlogBySlug(slug)
        if (response.success) {
          setBlog(response.data)
        }
      } catch (err) {
        console.error("Error fetching blog:", err)
        setError("Failed to load blog post")
      } finally {
        setLoading(false)
      }
    }

    fetchBlog()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950">
        <Hero title="Loading..." subtitle="Blog" />
        <section className="section-padding">
          <div className="container-custom text-center">
            <div className="spinner w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400">Loading blog post...</p>
          </div>
        </section>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-slate-950">
        <Hero title="Not Found" subtitle="Blog" />
        <section className="section-padding">
          <div className="container-custom text-center">
            <p className="text-red-400 mb-4">{error || "Blog post not found"}</p>
            <button
              onClick={() => navigate("/blog")}
              className="btn-primary inline-flex items-center gap-2"
            >
              <ArrowLeft size={20} />
              Back to Blog
            </button>
          </div>
        </section>
      </div>
    )
  }

  const authorName = blog.author?.name || "Systech Team"
  const publishDate = blog.published_at || blog.created_at

  return (
    <div className="min-h-screen bg-slate-950">
      <Hero title={blog.title} subtitle={blog.category} />

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {/* Back Button */}
          <button
            onClick={() => navigate("/blog")}
            className="text-slate-400 hover:text-white flex items-center gap-2 mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </button>

          {/* Featured Image */}
          {blog.featured_image && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 rounded-2xl overflow-hidden"
            >
              <img
                src={blog.featured_image}
                alt={blog.title}
                className="w-full h-96 object-cover"
              />
            </motion.div>
          )}

          {/* Meta Information */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center gap-6 mb-8 text-sm text-slate-400"
          >
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>{authorName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{new Date(publishDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric"
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{Math.ceil(blog.content.split(" ").length / 200)} min read</span>
            </div>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
              {blog.category}
            </span>
          </motion.div>

          {/* Excerpt */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-slate-300 mb-8 leading-relaxed font-light"
          >
            {blog.excerpt}
          </motion.p>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">
              {blog.content}
            </div>
          </motion.div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 pt-8 border-t border-slate-800"
            >
              <h3 className="text-slate-400 text-sm font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}

export default BlogDetail
