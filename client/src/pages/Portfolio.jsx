import { useState } from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import { PORTFOLIO_PROJECTS } from '../utils/constants'

const Portfolio = () => {
  const [filter, setFilter] = useState('all')

  const categories = ['all', 'iot', 'software', 'robotics', 'pcb']

  const filteredProjects = filter === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(project => project.category === filter)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <Hero
        title="Real Results"
        subtitle="Our Portfolio"
        description="Explore our successful projects delivered for clients across US, EU, and Asia"
        ctaText="Start Your Project"
        ctaLink="/contact"
      />

      {/* Filter Section */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  filter === category
                    ? 'bg-primary text-white'
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: 'Projects Completed', value: '50+' },
              { label: 'Happy Clients', value: '35+' },
              { label: 'Countries Served', value: '12' },
              { label: 'Client Retention', value: '95%' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-display font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study CTA */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="card text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              Want to See Detailed Case Studies?
            </h2>
            <p className="text-slate-400 mb-6">
              Get access to in-depth project documentation, technical specifications, and client testimonials.
            </p>
            <a
              href="/contact"
              className="btn-primary inline-block"
            >
              Request Case Studies
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio
