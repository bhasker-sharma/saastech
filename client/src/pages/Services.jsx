import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import { SERVICES } from '../utils/constants'
import { Link } from 'react-router-dom'

const PCB3D = lazy(() => import('../components/PCB3D'))
const RobotArm3D = lazy(() => import('../components/RobotArm3D'))

const Services = () => {
  const [activeDemo, setActiveDemo] = useState('pcb')

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <Hero
        title="Complete Engineering Solutions"
        subtitle="Our Services"
        description="From concept to deployment, we deliver end-to-end engineering services tailored for global clients"
        ctaText="Request Quote"
        ctaLink="/quote"
      />

      {/* 3D Demo Section */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - 3D Demo */}
            <div className="h-[500px] bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden">
              <Suspense fallback={
                <div className="flex items-center justify-center h-full">
                  <div className="spinner"></div>
                </div>
              }>
                {activeDemo === 'pcb' ? <PCB3D /> : <RobotArm3D />}
              </Suspense>
            </div>

            {/* Right - Demo Controls */}
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-6">
                Interactive 3D Demonstrations
              </h2>
              <p className="text-slate-400 mb-8">
                Explore our capabilities through interactive 3D models. Use your mouse to rotate, zoom, and inspect our work.
              </p>

              <div className="space-y-4">
                <button
                  onClick={() => setActiveDemo('pcb')}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    activeDemo === 'pcb'
                      ? 'border-primary bg-primary/10'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <h3 className="text-lg font-bold text-white mb-2">PCB Design</h3>
                  <p className="text-sm text-slate-400">
                    Professional multi-layer PCB design with component placement and routing optimization
                  </p>
                </button>

                <button
                  onClick={() => setActiveDemo('robot')}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    activeDemo === 'robot'
                      ? 'border-primary bg-primary/10'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <h3 className="text-lg font-bold text-white mb-2">Robotics Prototypes</h3>
                  <p className="text-sm text-slate-400">
                    ROS2-based robotics with advanced motion planning and gripper control
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Our Service Portfolio
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Comprehensive engineering services with proven track records
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                detailed={true}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Service Comparison
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Choose the right service for your project needs
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left py-4 px-4 text-white font-semibold">Service</th>
                  <th className="text-left py-4 px-4 text-white font-semibold">Timeline</th>
                  <th className="text-left py-4 px-4 text-white font-semibold">Ideal For</th>
                  <th className="text-left py-4 px-4 text-white font-semibold">Deliverables</th>
                </tr>
              </thead>
              <tbody>
                {SERVICES.map((service) => (
                  <motion.tr
                    key={service.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="border-b border-slate-800 hover:bg-slate-900/30 transition-colors"
                  >
                    <td className="py-4 px-4 text-slate-300">{service.title}</td>
                    <td className="py-4 px-4 text-slate-400">{service.deliverable}</td>
                    <td className="py-4 px-4 text-slate-400 text-sm">
                      {service.features[0]}
                    </td>
                    <td className="py-4 px-4 text-slate-400 text-sm">
                      Code + Docs + Support
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary to-accent">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-slate-100 mb-8 max-w-2xl mx-auto">
            Every project is unique. Let&apos;s discuss your specific requirements.
          </p>
          <Link
            to="/quote"
            className="bg-white text-primary hover:bg-slate-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-block"
          >
            Request Custom Quote
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Services
