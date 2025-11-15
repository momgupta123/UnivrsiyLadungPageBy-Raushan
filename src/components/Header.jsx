import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Header({ universityName }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = ['Home', 'Courses', 'Fees', 'Placements', 'Facilities']

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* University Name Click -> Techville Page */}
          <Link to="/TechvillePage" className="text-2xl font-bold text-primary">
            {universityName}
          </Link>

          <nav className="hidden md:flex space-x-8">
            {/* Section Scroll Links */}
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {item}
              </a>
            ))}

            {/* Switch University Link */}
            <Link
              to="/techville"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Another University
            </Link>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden hover:bg-gray-100 dark:hover:bg-slate-800 p-2 rounded transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2 fade-in-up">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-2 text-foreground hover:text-primary hover:bg-secondary transition-colors"
              >
                {item}
              </a>
            ))}

            {/* Mobile Switch University */}
            <Link
              to="/techville"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-foreground hover:text-primary hover:bg-secondary transition-colors"
            >
              Another University
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
