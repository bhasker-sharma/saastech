import { motion } from 'framer-motion'
import { MessageSquare, Clock, CheckCircle } from 'lucide-react'
import Hero from '../components/Hero'
import QuoteForm from '../components/QuoteForm'

const Quote = () => {
  return (
    <div className="min-h-screen">
      <Hero
        title="Request a Custom Quote"
        subtitle="Get Started"
        description="Tell us about your project and receive a tailored proposal within 24 hours"
      />

      <section className="section-padding bg-slate-950">
        <div className="container-custom max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold text-white mb-6">
                Why Request a Quote?
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Tailored Proposal
                    </h3>
                    <p className="text-slate-400">
                      Get a customized proposal based on your specific requirements, budget, and timeline
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Quick Response
                    </h3>
                    <p className="text-slate-400">
                      Our team reviews and responds to all quote requests within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      No Commitment
                    </h3>
                    <p className="text-slate-400">
                      Requesting a quote is free with no obligation to proceed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 card bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                <h3 className="text-xl font-semibold text-white mb-4">
                  What Happens Next?
                </h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">1.</span>
                    <span>We review your project requirements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">2.</span>
                    <span>Our team prepares a customized proposal with pricing and timeline</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">3.</span>
                    <span>We schedule a call to discuss the proposal and answer your questions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">4.</span>
                    <span>Once approved, we kickoff your project immediately</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <h2 className="text-2xl font-display font-bold text-white mb-6">
                Tell Us About Your Project
              </h2>
              <QuoteForm />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            Prefer to Talk First?
          </h2>
          <p className="text-slate-400 mb-8">
            Feel free to reach out directly via email or explore our case studies
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:info@systech.in"
              className="btn-primary"
            >
              Email Us
            </a>
            <a
              href="/portfolio"
              className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Quote
