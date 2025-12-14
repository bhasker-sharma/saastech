import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const ProjectCard = ({ project, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="card-hover overflow-hidden"
    >
      {/* Project Image */}
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 mb-4 rounded-lg overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-slate-600 text-sm">Project Image</div>
        </div>
        <div className="absolute top-2 right-2">
          <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-accent text-xs font-semibold rounded-full">
            {project.category.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-slate-400 text-sm mb-4">{project.description}</p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {Object.entries(project.metrics).map(([key, value]) => (
            <div key={key} className="text-center p-2 bg-slate-800/50 rounded">
              <div className="text-accent font-bold text-sm">{value}</div>
              <div className="text-slate-500 text-xs capitalize">{key}</div>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <a
          href={project.live}
          className="flex items-center text-accent hover:text-accent-dark transition-colors group"
        >
          <span className="text-sm font-semibold">View Details</span>
          <ExternalLink
            size={16}
            className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
          />
        </a>
      </div>
    </motion.div>
  )
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    metrics: PropTypes.object.isRequired,
    tech: PropTypes.arrayOf(PropTypes.string).isRequired,
    live: PropTypes.string.isRequired
  }).isRequired,
  index: PropTypes.number
}

export default ProjectCard
