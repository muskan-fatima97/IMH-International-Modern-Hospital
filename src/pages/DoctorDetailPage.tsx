import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doctorProfiles, type DoctorDetail } from '../data/DoctorsDetail'
import BookAppointmentModal from '../components/layout/BookAppointmentModal'


const TABS = ['Research', 'Awards', 'Publications'] as const
type Tab = (typeof TABS)[number]

const DoctorDetailPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const [isBookingOpen, setIsBookingOpen] = useState(false)


  const doctor = doctorProfiles.find(
    (d) => d.href === `/doctors/${slug}`
  )

  const [activeTab, setActiveTab] = useState<Tab>('Research')

  if (!doctor) {
    return (
      <div className="py-20 text-center text-gray-500">
        Doctor not found.
      </div>
    )
  }

  const tabContent: Record<Tab, string[] | undefined> = {
    Research: doctor.research,
    Awards: doctor.awards,
    Publications: doctor.publications,
  }

  const activeItems = tabContent[activeTab] ?? []

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section
        className="relative h-[500px] w-full overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url(/bg-department-deatils.png)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-16">
          <h1 className="text-3xl font-bold text-white lg:text-4xl">
            Our Doctors &amp; Specialists
          </h1>

          <p className="mt-2 text-sm text-white/90">
            <Link to="/doctors" className="hover:underline">
              DOCTORS
            </Link>

            <span className="mx-2">»</span>

            {doctor.name}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-16">

        {/* Summary */}
        <div className="grid grid-cols-1 gap-6 rounded-lg bg-sky-50 p-6 sm:grid-cols-[200px_1fr] sm:p-8">
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="h-56 w-full rounded-lg object-cover sm:h-full"
          />

          <div className="flex flex-col justify-center">
            <h2 className="text-xl font-bold text-gray-900">
              {doctor.name}
            </h2>

            <p className="text-base text-gray-500">
              {doctor.title}
            </p>

            <span className="mt-3 w-fit rounded-full border border-sky-500 px-3 py-1 text-xs font-medium text-sky-600">
              {doctor.experienceYears}
            </span>

            <p className="mt-4 text-sm">
              <span className="font-bold text-gray-800">
                Languages Spoken:{' '}
              </span>

              <span className="text-gray-600">
                {doctor.languages}
              </span>
            </p>

            <button
              type="button"
              onClick={() => setIsBookingOpen(true)}
              className="mt-4 w-fit rounded-md bg-sky-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-600"
            >
              Book Appointment
            </button>
          </div>
        </div>

        {/* Biography */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Biography
          </h2>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-gray-600">
            {doctor.biography.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {/* Expertise */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Expertise
          </h2>

          <div className="mt-4 flex flex-wrap gap-3">
            {doctor.expertise.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-sky-500 px-3 py-1.5 text-xs font-medium text-sky-600"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Education
          </h2>

          <div className="mt-4 space-y-4 rounded-lg bg-green-50 p-6">
            {doctor.education.map((entry, i) => (
              <div
                key={i}
                className="flex items-stretch gap-4"
              >
                <div className="flex w-24 flex-shrink-0 items-center justify-center rounded-md bg-sky-600 px-2 text-center text-sm font-semibold text-white">
                  {entry.year}
                </div>

                <div className="flex-1 rounded-md border border-sky-400 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-800">
                    {entry.title}
                  </p>

                  <p className="text-sm text-gray-500">
                    {entry.institution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Affiliations */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">
            Affiliations
          </h2>

          <ul className="mt-4 list-disc space-y-2 rounded-lg bg-sky-50 p-6 pl-10 text-sm text-gray-700">
            {doctor.affiliations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Research / Awards / Publications */}
        <section className="mt-12">
          <div className="flex w-fit overflow-hidden rounded-t-md">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 text-sm font-semibold transition ${activeTab === tab
                  ? 'bg-sky-500 text-white'
                  : 'bg-gray-700 text-white/80 hover:bg-gray-600'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="rounded-b-md rounded-tr-md border border-gray-200 p-6 text-sm text-gray-700">
            {activeItems.length > 0 ? (
              <ul className="list-disc space-y-1 pl-5">
                {activeItems.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400">
                No {activeTab.toLowerCase()} listed yet.
              </p>
            )}
          </div>
        </section>

        <BookAppointmentModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          initialDoctorName={doctor.name}
          initialDepartment={doctor.tags?.[0]}
        />
      </div>
    </div>
  )
}

export default DoctorDetailPage