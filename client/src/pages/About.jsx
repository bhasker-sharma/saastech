import { motion } from 'framer-motion'
import { Users, Target, Award, Globe2, Clock, Shield } from 'lucide-react'
import Hero from '../components/Hero'

const About = () => {
  const team = [
    {
      name: 'Engineering Team',
      role: 'Full-Stack & Embedded',
      expertise: 'React, Node.js, Python, C++, ROS2',
      experience: '8+ years average'
    },
    {
      name: 'Hardware Team',
      role: 'PCB & Electronics',
      expertise: 'KiCAD, Altium, Circuit Design',
      experience: '10+ years average'
    },
    {
      name: 'Robotics Team',
      role: 'Automation & AI',
      expertise: 'ROS2, Computer Vision, ML',
      experience: '7+ years average'
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery Call',
      description: 'Free 30-minute consultation to understand your requirements and timeline'
    },
    {
      step: '02',
      title: 'Proposal & Quote',
      description: 'Detailed technical proposal with clear milestones and fixed pricing'
    },
    {
      step: '03',
      title: 'Sprint Planning',
      description: 'Agile sprints with weekly demos and continuous client feedback'
    },
    {
      step: '04',
      title: 'Development',
      description: 'Daily standups, code reviews, and transparent progress tracking'
    },
    {
      step: '05',
      title: 'Testing & QA',
      description: 'Comprehensive testing, documentation, and knowledge transfer'
    },
    {
      step: '06',
      title: 'Deployment',
      description: 'Production deployment with 30 days post-launch support included'
    }
  ]

  const certifications = [
    'ISO 9001:2015 Quality Management',
    'Agile Certified Practitioners',
    'AWS Solutions Architects',
    'ROS2 Certified Developers'
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <Hero
        title="Why Systech?"
        subtitle="About Us"
        description="India's premier engineering partner for US and EU clients seeking quality, speed, and innovation"
      />

      {/* Mission & Vision */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <Target className="text-accent mb-4" size={48} />
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-slate-400">
                To bridge the gap between innovative ideas and production-ready solutions by providing world-class engineering services from India. We combine technical excellence with cultural alignment to deliver exceptional value to our global clients.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <Globe2 className="text-accent mb-4" size={48} />
              <h2 className="text-2xl font-bold text-white mb-4">Global Reach</h2>
              <p className="text-slate-400">
                Based in Bangalore, India&apos;s Silicon Valley, we serve clients across 12 countries. Our IST timezone (UTC+5:30) provides perfect overlap with US mornings and EU afternoons, enabling real-time collaboration across continents.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Our Expert Teams
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Specialized engineering teams with deep domain expertise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-white" size={40} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-accent font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-slate-400 mb-2">{member.expertise}</p>
                <p className="text-xs text-slate-500">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Our Process
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Transparent, agile methodology from concept to deployment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="text-5xl font-display font-bold gradient-text mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timezone Advantage */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Clock className="text-accent mb-4" size={48} />
              <h2 className="text-3xl font-display font-bold text-white mb-4">
                Timezone Advantage
              </h2>
              <p className="text-slate-400 mb-6">
                Our IST (UTC+5:30) timezone provides strategic advantages for US and EU clients:
              </p>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  <span><strong>US Clients:</strong> We start working when you sleep. Morning standup when you wake up.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  <span><strong>EU Clients:</strong> Perfect afternoon overlap (2-6 PM CET = 6:30-10:30 PM IST)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">•</span>
                  <span><strong>Around-the-clock:</strong> Progress updates every 24 hours, faster turnaround</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="text-slate-400">New York (EST)</span>
                  <span className="text-accent font-bold">9:00 AM</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="text-slate-400">London (GMT)</span>
                  <span className="text-accent font-bold">2:00 PM</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Berlin (CET)</span>
                  <span className="text-accent font-bold">3:00 PM</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="text-slate-400">Bangalore (IST)</span>
                  <span className="text-primary font-bold text-xl">7:30 PM</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <Award className="text-accent mx-auto mb-4" size={48} />
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Certifications & Standards
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Committed to quality and professional excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center"
              >
                <Shield className="text-accent mx-auto mb-3" size={32} />
                <p className="text-white font-semibold">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary to-accent">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            India&apos;s Global Engineering Partner
          </h2>
          <p className="text-xl text-slate-100 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how we can help accelerate your next project
          </p>
          <a
            href="/contact"
            className="bg-white text-primary hover:bg-slate-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-block"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  )
}

export default About
