import { useState } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal',
]

const COURSES = ['B.Tech - CSE', 'B.Tech - ECE', 'MBA - Finance', 'MBA - Marketing']

export function LeadForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    state: '',
    course: '',
    intakeYear: new Date().getFullYear().toString(),
    consent: false,
  })

  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      setMessage('Full Name is required')
      return false
    }
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setMessage('Valid email is required')
      return false
    }
    if (!formData.phoneNumber.match(/^\d{10}$/)) {
      setMessage('Phone number must be 10 digits')
      return false
    }
    if (!formData.state) {
      setMessage('State is required')
      return false
    }
    if (!formData.course) {
      setMessage('Course is required')
      return false
    }
    if (!formData.consent) {
      setMessage('You must agree to be contacted')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      setStatus('error')
      return
    }

    setStatus('loading')
    try {
      // Send to Pipedream webhook
      const pipedreamWebhookUrl = import.meta.env.VITE_PIPEDREAM_WEBHOOK
      
      if (pipedreamWebhookUrl) {
        try {
          await fetch(pipedreamWebhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              timestamp: new Date().toISOString(),
              source: 'university-landing-page',
              ...formData,
            }),
          })
        } catch (pipedreamError) {
          console.error('Pipedream integration error:', pipedreamError)
        }
      }

      // Log locally
      console.log('Lead form submitted:', formData)

      setStatus('success')
      setMessage('Thank you! We will contact you soon.')
      setFormData({
        fullName: '',
        email: '',
        phoneNumber: '',
        state: '',
        course: '',
        intakeYear: new Date().getFullYear().toString(),
        consent: false,
      })
      setTimeout(() => setStatus('idle'), 5000)
    } catch (error) {
      setStatus('error')
      setMessage('An error occurred. Please try again.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md space-y-4 fade-in-up"
    >
      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="tel"
          name="phoneNumber"
          placeholder="Phone Number (10 digits)"
          value={formData.phoneNumber}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600"
        />
        <select
          name="state"
          value={formData.state}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600"
        >
          <option value="">Select State</option>
          {INDIAN_STATES.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <select
          name="course"
          value={formData.course}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600"
        >
          <option value="">Select Course</option>
          {COURSES.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
        <select
          name="intakeYear"
          value={formData.intakeYear}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg dark:bg-slate-700 dark:border-slate-600"
        >
          {[2025, 2026, 2027, 2028].map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-center space-x-2">
        <input type="checkbox" name="consent" checked={formData.consent} onChange={handleChange} className="w-4 h-4" />
        <span className="text-sm">I agree to be contacted by the university</span>
      </label>

      {message && (
        <div
          className={`flex items-center gap-2 p-3 rounded-lg ${
            status === 'error'
              ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100'
              : status === 'success'
                ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100'
                : 'bg-gray-100 dark:bg-gray-700'
          }`}
        >
          {status === 'error' && <AlertCircle size={20} />}
          {status === 'success' && <CheckCircle size={20} />}
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50"
      >
        {status === 'loading' ? 'Submitting...' : 'Apply Now'}
      </button>
    </form>
  )
}
