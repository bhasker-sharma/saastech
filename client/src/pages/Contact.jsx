import { motion } from 'framer-motion'
import { Mail, MapPin, Clock, MessageCircle, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import Hero from '../components/Hero'
import ContactForm from '../components/ContactForm'
import { COMPANY_INFO, FAQ_DATA } from '../utils/constants'

const Contact = () => {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <Hero
        title="Let's Build Something Amazing"
        subtitle="Contact Us"
        description="Get a free consultation and project estimate within 24 hours"
      />

      {/* Contact Section */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-display font-bold text-white mb-6">
                Get in Touch
              </h2>
              <p className="text-slate-400 mb-8">
                Have a project in mind? We&apos;d love to hear about it. Fill out the form and our team will get back to you within 24 hours during IST business hours.
              </p>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-slate-400 hover:text-accent transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Location</h3>
                    <p className="text-slate-400">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                {/* Timezone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Timezone</h3>
                    <p className="text-slate-400">{COMPANY_INFO.timezone}</p>
                    <p className="text-sm text-slate-500 mt-1">
                      Business Hours: 9 AM - 6 PM IST (Mon-Fri)
                    </p>
                  </div>
                </div>

                {/* Live Chat */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Live Chat</h3>
                    <p className="text-slate-400">Available during business hours</p>
                    <button className="text-accent hover:text-accent-dark text-sm mt-1 font-semibold">
                      Start Chat →
                    </button>
                  </div>
                </div>
              </div>

              {/* Timezone Info Card */}
              <div className="mt-8 card bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30">
                <h3 className="text-white font-semibold mb-3">
                  Working with Global Clients
                </h3>
                <div className="space-y-2 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>San Francisco (PST)</span>
                    <span className="text-accent">6:30 AM IST = 5 PM PST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>New York (EST)</span>
                    <span className="text-accent">6:30 PM IST = 8 AM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>London (GMT)</span>
                    <span className="text-accent">3 PM IST = 9:30 AM GMT</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Berlin (CET)</span>
                    <span className="text-accent">3 PM IST = 10:30 AM CET</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="card"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-slate-400">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card cursor-pointer"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`text-accent flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                    size={24}
                  />
                </div>
                {openFaq === index && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-slate-400 mt-4 pt-4 border-t border-slate-800"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="section-padding bg-slate-950">
        <div className="container-custom">
          <div className="h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center border border-slate-800">
            <div className="text-center">
              <MapPin className="text-accent mx-auto mb-4" size={48} />
              <p className="text-slate-400">Map integration available</p>
              <p className="text-sm text-slate-500 mt-2">Bangalore, Karnataka, India</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
