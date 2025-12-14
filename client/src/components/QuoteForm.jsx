import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { submitQuoteRequest } from '../utils/api'

const QuoteForm = () => {
  const [status, setStatus] = useState({ type: '', message: '' })
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm()

  const onSubmit = async (data) => {
    try {
      setStatus({ type: '', message: '' })
      await submitQuoteRequest(data)

      setStatus({
        type: 'success',
        message: 'Quote request received! Check your email for confirmation. We will contact you within 24 hours.'
      })
      reset()
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Something went wrong. Please try again or email us directly at info@systech.in'
      })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label htmlFor="full_name" className="block text-sm font-medium text-slate-300 mb-2">
          Full Name *
        </label>
        <input
          id="full_name"
          type="text"
          {...register('full_name', { required: 'Name is required' })}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
          placeholder="John Doe"
        />
        {errors.full_name && (
          <p className="mt-1 text-sm text-red-400">{errors.full_name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
          Email Address *
        </label>
        <input
          id="email"
          type="email"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address'
            }
          })}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
          placeholder="john@company.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-2">
          Company Name (Optional)
        </label>
        <input
          id="company"
          type="text"
          {...register('company')}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
          placeholder="Your Company Inc."
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="project_type" className="block text-sm font-medium text-slate-300 mb-2">
            Service Type *
          </label>
          <select
            id="project_type"
            {...register('project_type', { required: 'Please select a service type' })}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
          >
            <option value="">Select a service</option>
            <option value="IoT Dashboard MVP">IoT Dashboard MVP</option>
            <option value="Custom Software Development">Custom Software Development</option>
            <option value="Robotics Prototypes">Robotics Prototypes</option>
            <option value="PCB Design">PCB Design</option>
            <option value="AI Workflows">AI Workflows</option>
            <option value="R&D Collaboration">R&D Collaboration</option>
            <option value="Other">Other</option>
          </select>
          {errors.project_type && (
            <p className="mt-1 text-sm text-red-400">{errors.project_type.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-slate-300 mb-2">
            Budget Range (Optional)
          </label>
          <select
            id="budget"
            {...register('budget')}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
          >
            <option value="">Select budget range</option>
            <option value="Under $10K">Under $10K</option>
            <option value="$10K - $25K">$10K - $25K</option>
            <option value="$25K - $50K">$25K - $50K</option>
            <option value="$50K - $100K">$50K - $100K</option>
            <option value="$100K+">$100K+</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="timeline" className="block text-sm font-medium text-slate-300 mb-2">
          Project Timeline (Optional)
        </label>
        <select
          id="timeline"
          {...register('timeline')}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">Select timeline</option>
          <option value="ASAP (1-2 weeks)">ASAP (1-2 weeks)</option>
          <option value="1-2 months">1-2 months</option>
          <option value="2-4 months">2-4 months</option>
          <option value="4+ months">4+ months</option>
          <option value="Flexible">Flexible</option>
        </select>
      </div>

      <div>
        <label htmlFor="project_details" className="block text-sm font-medium text-slate-300 mb-2">
          Project Details *
        </label>
        <textarea
          id="project_details"
          rows={6}
          {...register('project_details', {
            required: 'Please describe your project',
            minLength: {
              value: 20,
              message: 'Please provide more details (min 20 characters)'
            }
          })}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
          placeholder="Describe your project requirements, goals, and any specific technical needs..."
        />
        {errors.project_details && (
          <p className="mt-1 text-sm text-red-400">{errors.project_details.message}</p>
        )}
      </div>

      {status.message && (
        <div
          className={`flex items-center gap-2 p-4 rounded-lg ${
            status.type === 'success'
              ? 'bg-green-900/20 border border-green-700 text-green-400'
              : 'bg-red-900/20 border border-red-700 text-red-400'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
          <p className="text-sm">{status.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <div className="spinner w-5 h-5 border-2"></div>
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <Send size={20} />
            <span>Request Quote</span>
          </>
        )}
      </button>

      <p className="text-center text-sm text-slate-500">
        We typically respond within 24 hours with a customized proposal
      </p>
    </form>
  )
}

export default QuoteForm
