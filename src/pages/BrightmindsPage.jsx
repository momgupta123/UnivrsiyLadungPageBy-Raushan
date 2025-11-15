import { useRef } from 'react'
import { Header } from '../components/Header'
import { HeroSection } from '../components/HeroSection'
import { CTAButtons } from '../components/CTAButtons'
import { LeadForm } from '../components/LeadForm'
import { Footer } from '../components/Footer'
import { SectionCard } from '../components/SectionCard'
import { BookOpen, Users, Award, Laptop, Building, Trees } from 'lucide-react'

export default function BrightmindsPage() {
  const formRef = useRef(null)

  const handleApplyClick = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header universityName="BrightMinds University" currentPage="brightminds" />

      <HeroSection title="BrightMinds University" subtitle="Excellence in Education, Empowering Tomorrow's Leaders" />

      <section id="overview" className="py-16 bg-secondary dark:bg-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">Welcome to BrightMinds</h2>
          <p className="text-lg text-center text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            BrightMinds University is recognized for its commitment to academic excellence and holistic student
            development. Our world-class faculty and innovative curriculum prepare students to excel in their chosen
            careers and make meaningful contributions to society.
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
              description="Comprehensive 4-year program with focus on full-stack development, cloud computing, and emerging technologies."
              icon={<Laptop />}
            />
            <SectionCard
              title="B.Tech Electronics & Communication"
              description="Advanced 4-year curriculum covering VLSI design, wireless systems, and signal processing with industry exposure."
              icon={<BookOpen />}
            />
            <SectionCard
              title="MBA - Finance"
              description="Elite 2-year MBA program emphasizing financial markets, investment management, and corporate finance strategy."
              icon={<Award />}
            />
            <SectionCard
              title="MBA - Marketing"
              description="Strategic 2-year program focusing on digital transformation, consumer behavior, and global marketing trends."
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
              <h3 className="text-2xl font-bold text-primary mb-4">Flexible Fee Structure</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                We believe quality education should be accessible. Flexible payment plans and EMI options available for
                all programs.
              </p>
              <p className="text-lg font-semibold text-accent">Starting from ₹1,10,000/year</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-primary mb-4">Comprehensive Scholarships</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Merit scholarships up to 60%, need-based support, reserved category scholarships, and special grants for
                athletes.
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
              <p className="text-4xl font-bold text-primary mb-2">96%</p>
              <p className="text-gray-700 dark:text-gray-300">Placement Rate</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md text-center">
              <p className="text-4xl font-bold text-accent mb-2">₹8.2 LPA</p>
              <p className="text-gray-700 dark:text-gray-300">Average Package</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md text-center">
              <p className="text-4xl font-bold text-primary mb-2">₹16.5 LPA</p>
              <p className="text-gray-700 dark:text-gray-300">Highest Package</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md text-center">
              <p className="text-4xl font-bold text-accent mb-2">450+</p>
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
              title="Extensive Library"
              description="250+ international journals, 100,000+ books, reading halls, and 24-hour digital library access."
              icon={<BookOpen />}
            />
            <SectionCard
              title="World-class Hostel"
              description="Spacious rooms, high-speed Wi-Fi, modern cafeteria, and recreational facilities for student welfare."
              icon={<Building />}
            />
            <SectionCard
              title="Cutting-edge Labs"
              description="AI labs, IoT labs, cloud computing labs, and specialized research facilities for practical learning."
              icon={<Laptop />}
            />
            <SectionCard
              title="Vibrant Campus"
              description="Sports complex, gymnasium, auditorium, and lush green campus with modern infrastructure."
              icon={<Trees />}
            />
            <SectionCard
              title="Industry Partnerships"
              description="Collaborations with leading tech companies, guest lectures, internships, and real-world projects."
              icon={<Users />}
            />
            <SectionCard
              title="Excellence Center"
              description="Dedicated placement coaching, interview preparation, and career counseling services."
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
