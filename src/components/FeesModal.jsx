import { X } from 'lucide-react'
import { useState, useEffect } from 'react'

export function FeesModal({ isOpen, onClose }) {
  const [fees, setFees] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setLoading(true)
      // Mock API response instead of Next.js API route
      setTimeout(() => {
        setFees([
          { course: 'B.Tech - CSE', annualFee: '₹1,00,000', totalFee: '₹4,00,000' },
          { course: 'B.Tech - ECE', annualFee: '₹1,00,000', totalFee: '₹4,00,000' },
          { course: 'MBA - Finance', annualFee: '₹2,00,000', totalFee: '₹4,00,000' },
          { course: 'MBA - Marketing', annualFee: '₹2,00,000', totalFee: '₹4,00,000' },
        ])
        setLoading(false)
      }, 500)
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg max-w-2xl w-full">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Course Fees</h2>
          <button onClick={onClose} className="hover:bg-gray-100 dark:hover:bg-slate-700 p-2 rounded">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {loading ? (
            <p className="text-center">Loading fees information...</p>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Course</th>
                  <th className="text-left py-2">Annual Fee</th>
                  <th className="text-left py-2">Total Fee (4 Years)</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((fee) => (
                  <tr key={fee.course} className="border-b hover:bg-gray-50 dark:hover:bg-slate-700">
                    <td className="py-3">{fee.course}</td>
                    <td className="py-3">{fee.annualFee}</td>
                    <td className="py-3">{fee.totalFee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
