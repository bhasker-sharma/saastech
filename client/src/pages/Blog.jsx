import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import BlogCard from '../components/BlogCard'
import { getBlogs, getBlogCategories } from '../utils/api'

const Blog = () => {
  const [blogs, setBlogs] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [blogsResponse, categoriesResponse] = await Promise.all([
          getBlogs(),
          getBlogCategories()
        ])

        if (blogsResponse.success) {
          setBlogs(blogsResponse.data.data || [])
        }

        if (categoriesResponse.success) {
          setCategories(categoriesResponse.data || [])
        }
      } catch (err) {
        console.error('Error fetching blogs:', err)
        setError('Failed to load blogs')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <Hero
        title="Latest Engineering Insights"
        subtitle="Our Blog"
        description="Expert perspectives on IoT, robotics, software development, and emerging technologies"
      />

      {/* Blog Posts */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          {loading ? (
            <div className="text-center text-slate-400 py-12">
              <div className="spinner w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p>Loading blogs...</p>
            </div>
          ) : error ? (
            <div className="text-center text-red-400 py-12">
              <p>{error}</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center text-slate-400 py-12">
              <p className="text-xl">No blog posts published yet.</p>
              <p className="text-sm mt-2">Check back soon for new content!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card text-center"
          >
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-slate-400 mb-6">
              Get monthly insights on engineering trends, project case studies, and technology updates.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>

            <p className="text-xs text-slate-500 mt-4">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="section-padding bg-slate-950">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                Explore by Category
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => {
                const colors = [
                  'from-blue-500 to-cyan-500',
                  'from-purple-500 to-pink-500',
                  'from-green-500 to-emerald-500',
                  'from-orange-500 to-red-500'
                ]
                const color = colors[index % colors.length]

                return (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="card-hover cursor-pointer"
                  >
                    <div className={`h-32 bg-gradient-to-br ${color} rounded-lg mb-4 flex items-center justify-center`}>
                      <span className="text-white text-4xl font-bold">{category.count}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{category.category}</h3>
                    <p className="text-slate-400 text-sm">{category.count} {category.count === 1 ? 'Article' : 'Articles'}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default Blog
