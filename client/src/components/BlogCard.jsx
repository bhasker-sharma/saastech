import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, User } from 'lucide-react'

const BlogCard = ({ post, index = 0 }) => {
  const authorName = post.author?.name || 'Systech Team'
  const publishDate = post.published_at || post.date
  const featuredImage = post.featured_image
  const blogSlug = post.slug || post.id

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="card-hover overflow-hidden"
    >
      <Link to={`/blog/${blogSlug}`} className="block">
      {/* Featured Image */}
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 mb-4 rounded-lg overflow-hidden">
        {featuredImage ? (
          <img
            src={featuredImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-slate-600 text-sm">No Image</div>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-accent text-xs font-semibold rounded-full">
            {post.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 className="text-xl font-bold text-white mb-2 hover:text-accent transition-colors cursor-pointer">
          {post.title}
        </h3>
        <p className="text-slate-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>

        {/* Meta */}
        <div className="flex items-center space-x-4 text-xs text-slate-500">
          <div className="flex items-center">
            <User size={14} className="mr-1" />
            <span>{authorName}</span>
          </div>
          <div className="flex items-center">
            <Calendar size={14} className="mr-1" />
            <span>{new Date(publishDate).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
      </Link>
    </motion.article>
  )
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    title: PropTypes.string.isRequired,
    excerpt: PropTypes.string.isRequired,
    author: PropTypes.object,
    published_at: PropTypes.string,
    date: PropTypes.string,
    category: PropTypes.string.isRequired,
    featured_image: PropTypes.string
  }).isRequired,
  index: PropTypes.number
}

export default BlogCard
