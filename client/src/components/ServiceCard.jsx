import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import * as Icons from 'lucide-react'

const ServiceCard = ({ service, detailed = false, index = 0 }) => {
  const Icon = Icons[service.icon] || Icons.Cpu

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="card-hover h-full"
    >
      <div className="flex flex-col h-full">
        {/* Icon */}
        <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
          <Icon className="text-white" size={28} />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>

        {/* Description */}
        <p className="text-slate-400 mb-4 flex-grow">
          {detailed ? service.details : service.description}
        </p>

        {/* Tech Stack */}
        {detailed && (
          <div className="mb-4">
            <p className="text-sm text-slate-500 mb-2">Technologies:</p>
            <div className="flex flex-wrap gap-2">
              {service.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        {detailed && service.features && (
          <div className="mb-4">
            <p className="text-sm text-slate-500 mb-2">Key Features:</p>
            <ul className="space-y-1">
              {service.features.map((feature) => (
                <li key={feature} className="text-sm text-slate-400 flex items-start">
                  <span className="text-accent mr-2">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Deliverable */}
        {detailed && (
          <div className="text-sm text-slate-500 mb-4">
            <span className="font-semibold">Timeline:</span> {service.deliverable}
          </div>
        )}

        {/* CTA */}
        <div className="mt-auto">
          <button className="flex items-center text-accent hover:text-accent-dark transition-colors group">
            <span className="text-sm font-semibold">Learn More</span>
            <ArrowRight
              size={16}
              className="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

ServiceCard.propTypes = {
  service: PropTypes.shape({
    icon: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    details: PropTypes.string,
    tech: PropTypes.arrayOf(PropTypes.string),
    features: PropTypes.arrayOf(PropTypes.string),
    deliverable: PropTypes.string
  }).isRequired,
  detailed: PropTypes.bool,
  index: PropTypes.number
}

export default ServiceCard
