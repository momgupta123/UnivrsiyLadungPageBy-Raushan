import { useRef } from 'react'
import { Header } from '../components/Header'
import { HeroSection } from '../components/HeroSection'
import { CTAButtons } from '../components/CTAButtons'
import { LeadForm } from '../components/LeadForm'
import { Footer } from '../components/Footer'
import { SectionCard } from '../components/SectionCard'
import { BookOpen, Users, Award, Laptop, Building, Trees } from 'lucide-react'

export default function TechvillePage() {
  const formRef = useRef(null)

  const handleApplyClick = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header universityName="TechVille University" currentPage="techville" />

      <HeroSection title="TechVille University" subtitle="Transforming Minds, Building Futures in Technology" />

      <section id="overview" className="py-16 bg-secondary dark:bg-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">Welcome to TechVille</h2>
          <p className="text-lg text-center text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            TechVille University is a premier institution dedicated to excellence in technology education. With
            state-of-the-art facilities, experienced faculty, and industry partnerships, we prepare students for
            successful careers in the digital age.
          </p>
        </div>
      </section>

      <section className="py-8 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CTAButtons onApplyClick={handleApplyClick} />
        </div>
      </section>

      <section id="courses" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Our Courses</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <SectionCard
              title="B.Tech Computer Science"
              description="4-year program covering advanced programming, AI, machine learning, and software development with hands-on projects."
              icon={<Laptop />}
            />
            <SectionCard
              title="B.Tech Electronics & Communication"
              description="4-year program focusing on digital systems, embedded systems, communication networks, and IoT technologies."
              icon={<BookOpen />}
            />
            <SectionCard
              title="MBA - Finance"
              description="2-year postgraduate program covering corporate finance, investments, financial analysis, and risk management."
              icon={<Award />}
            />
            <SectionCard
              title="MBA - Marketing"
              description="2-year postgraduate program in digital marketing, brand management, market research, and strategic planning."
              icon={<Users />}
            />
          </div>
        </div>
      </section>

      <section id="fees" className="py-16 bg-secondary dark:bg-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Fees & Scholarships</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-primary mb-4">Competitive Fees</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                We offer affordable fee structures with transparent pricing and no hidden costs. Different payment plans
                are available.
              </p>
              <p className="text-lg font-semibold text-accent">Starting from ₹1,00,000/year</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-primary mb-4">Merit & Need-based Scholarships</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Up to 50% tuition fee scholarships available for deserving students. Financial assistance programs for
                economically weaker sections.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="placements" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Placement Statistics</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md text-center">
              <p className="text-4xl font-bold text-primary mb-2">98%</p>
              <p className="text-gray-700 dark:text-gray-300">Placement Rate</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md text-center">
              <p className="text-4xl font-bold text-accent mb-2">₹8.5 LPA</p>
              <p className="text-gray-700 dark:text-gray-300">Average Package</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md text-center">
              <p className="text-4xl font-bold text-primary mb-2">₹18 LPA</p>
              <p className="text-gray-700 dark:text-gray-300">Highest Package</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md text-center">
              <p className="text-4xl font-bold text-accent mb-2">500+</p>
              <p className="text-gray-700 dark:text-gray-300">Companies Recruiting</p>
            </div>
          </div>
        </div>
      </section>

      <section id="facilities" className="py-16 bg-secondary dark:bg-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Our Facilities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <SectionCard
              title="Modern Library"
              description="State-of-the-art library with over 50,000 books, online databases, and dedicated study areas."
              icon={<BookOpen />}
            />
            <SectionCard
              title="Comfortable Hostel"
              description="Fully furnished hostel facilities with high-speed internet, dining, laundry, and recreational amenities."
              icon={<Building />}
            />
            <SectionCard
              title="Advanced Labs"
              description="Well-equipped computer labs, electronics labs, and specialized labs for hands-on practical learning."
              icon={<Laptop />}
            />
            <SectionCard
              title="Green Campus"
              description="Beautiful green campus with sports facilities, indoor and outdoor games, and recreational areas."
              icon={<Trees />}
            />
            <SectionCard
              title="Student Community"
              description="Active student clubs, cultural events, technical fests, and mentoring programs for holistic development."
              icon={<Users />}
            />
            <SectionCard
              title="Career Services"
              description="Dedicated placement cell, interview coaching, resume building, and internship opportunities."
              icon={<Award />}
            />
          </div>
        </div>
      </section>

      <section id="apply" ref={formRef} className="py-16 bg-background scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Apply Now</h2>
          <LeadForm />
        </div>
      </section>

      <Footer />
    </div>
  )
}
