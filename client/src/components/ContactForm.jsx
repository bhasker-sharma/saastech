import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { submitContactForm } from '../utils/api'

const ContactForm = () => {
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

      // API call - replace with actual endpoint
      await submitContactForm(data)

      setStatus({
        type: 'success',
        message: 'Thank you! We will get back to you within 24 hours.'
      })
      reset()
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Something went wrong. Please try again or email us directly.'
      })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
          Full Name *
        </label>
        <input
          id="name"
          type="text"
          {...register('full_name', { required: 'Name is required' })}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
          placeholder="John Doe"
        />
        {errors.full_name && (
          <p className="mt-1 text-sm text-red-400">{errors.full_name.message}</p>
        )}
      </div>

      {/* Email */}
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
          placeholder="john@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
        )}
      </div>

      {/* Project Type */}
      <div>
        <label htmlFor="projectType" className="block text-sm font-medium text-slate-300 mb-2">
          Project Type *
        </label>
        <select
          id="projectType"
          {...register('project_type', { required: 'Please select a project type' })}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">Select a service</option>
          <option value="iot">IoT Dashboard MVP</option>
          <option value="software">Custom Software Development</option>
          <option value="robotics">Robotics Prototypes</option>
          <option value="pcb">PCB Design</option>
          <option value="ai">AI Workflows</option>
          <option value="rd">R&D Collaboration</option>
          <option value="other">Other</option>
        </select>
        {errors.project_type && (
          <p className="mt-1 text-sm text-red-400">{errors.project_type.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
          Project Details *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register('message', {
            required: 'Please describe your project',
            minLength: {
              value: 20,
              message: 'Please provide more details (min 20 characters)'
            }
          })}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
          placeholder="Tell us about your project requirements, timeline, and budget..."
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
        )}
      </div>

      {/* Status Message */}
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

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <div className="spinner w-5 h-5 border-2"></div>
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send size={20} />
            <span>Send Message</span>
          </>
        )}
      </button>

      <p className="text-center text-sm text-slate-500">
        We typically respond within 24 hours during IST business hours
      </p>
    </form>
  )
}

export default ContactForm
