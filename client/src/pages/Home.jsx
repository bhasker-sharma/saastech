import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Clock, RefreshCw, TrendingUp } from 'lucide-react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import { SERVICES, COMPANY_INFO, WHY_SYSTECH, TECH_STACK, PORTFOLIO_PROJECTS } from '../utils/constants'

const Globe3D = lazy(() => import('../components/Globe3D'))

// Icon mapping for Why Systech section
const iconMap = {
  Clock,
  RefreshCw,
  TrendingUp
}

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center hero-gradient pt-20 pb-8">
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-1"
            >
              <div className="inline-block mb-4 px-4 py-2 bg-primary/20 border border-primary/30 rounded-full">
                <span className="text-accent text-sm font-semibold">
                  India&apos;s Global Engineering Partner
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-6 text-shadow leading-tight">
                {COMPANY_INFO.tagline}
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-4">
                IoT | Robotics | Software | Hardware | Rapid Prototypes
              </p>

              <div className="flex flex-wrap gap-3 sm:gap-6 mb-8 text-slate-300 text-sm sm:text-base">
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-accent flex-shrink-0" size={18} />
                  <span className="whitespace-nowrap">{COMPANY_INFO.stats.projects} Projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-accent flex-shrink-0" size={18} />
                  <span className="whitespace-nowrap">{COMPANY_INFO.stats.mvpTime} MVPs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-accent flex-shrink-0" size={18} />
                  <span className="whitespace-nowrap">{COMPANY_INFO.stats.availability} Sync</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary">
                  Get Free Consultation
                </Link>
                <Link to="/portfolio" className="btn-secondary">
                  View Portfolio
                </Link>
              </div>
            </motion.div>

            {/* Right - 3D Globe */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-2 lg:order-2 w-full"
            >
              <div className="h-[400px] sm:h-[450px] lg:h-[500px] w-full mx-auto">
                <Suspense fallback={<div className="flex items-center justify-center h-full"><div className="spinner"></div></div>}>
                  <Globe3D />
                </Suspense>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
            <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Our Services
            </h2>
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
              End-to-end engineering solutions for your next innovation
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary inline-flex items-center gap-2">
              View All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Systech */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Why Choose Systech?
            </h2>
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
              Strategic advantages of partnering with our Indian engineering team
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {WHY_SYSTECH.map((item, index) => {
              const Icon = iconMap[item.icon]
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card text-center"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base text-slate-400">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Teaser */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
              Real results from real clients
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {PORTFOLIO_PROJECTS.slice(0, 3).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-hover overflow-hidden"
              >
                <div className="relative h-40 sm:h-48 bg-gradient-to-br from-primary/20 to-accent/20 mb-4 rounded-lg">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-slate-600 text-xs sm:text-sm">Project Image</span>
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/portfolio" className="btn-primary inline-flex items-center gap-2">
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Technologies We Master
            </h2>
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto px-4">
              Cutting-edge tools and frameworks for modern solutions
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
            {TECH_STACK.map((tech) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-3 bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-primary/50 rounded-lg text-slate-300 font-semibold transition-all text-xs sm:text-sm md:text-base"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-accent">
        <div className="container-custom text-center px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            Ready to Build Your Next Project?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-100 mb-8 max-w-2xl mx-auto">
            Get a free consultation and project estimate within 24 hours
          </p>
          <Link to="/contact" className="bg-white text-primary hover:bg-slate-100 font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-block text-sm sm:text-base">
            Schedule Free Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
