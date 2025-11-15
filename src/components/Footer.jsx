export function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">About</h3>
            <p className="text-gray-100">Committed to excellence in education and student success.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-100">
              <li>
                <a href="#courses" className="hover:text-gray-200">
                  Courses
                </a>
              </li>
              <li>
                <a href="#placements" className="hover:text-gray-200">
                  Placements
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-gray-200">
                  Facilities
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <p className="text-gray-100">Email: info@university.edu</p>
            <p className="text-gray-100">Phone: +91-XXX-XXX-XXXX</p>
          </div>
        </div>
        <div className="border-t border-gray-300 pt-8 text-center text-gray-100">
          <p>&copy; 2025 University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
