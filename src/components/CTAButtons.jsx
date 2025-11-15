import { useState } from 'react'
import { FeesModal } from './FeesModal'

export function CTAButtons({ onApplyClick }) {
  const [isFeesOpen, setIsFeesOpen] = useState(false)

  const handleDownloadBrochure = () => {
    const element = document.createElement('a')
    element.href = '/sample-brochure.pdf'
    element.download = 'university-brochure.pdf'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
        <button
          onClick={() => setIsFeesOpen(true)}
          className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-semibold hover:shadow-lg hover:-translate-y-1"
        >
          Check Course-wise Fees
        </button>
        <button
          onClick={handleDownloadBrochure}
          className="px-8 py-3 bg-accent text-white rounded-lg hover:opacity-90 transition-all duration-200 font-semibold hover:shadow-lg hover:-translate-y-1"
        >
          Download Brochure
        </button>
        <button
          onClick={onApplyClick}
          className="px-8 py-3 bg-secondary text-foreground rounded-lg hover:opacity-90 transition-all duration-200 font-semibold hover:shadow-lg hover:-translate-y-1"
        >
          Apply Now
        </button>
      </div>
      <FeesModal isOpen={isFeesOpen} onClose={() => setIsFeesOpen(false)} />
    </>
  )
}
