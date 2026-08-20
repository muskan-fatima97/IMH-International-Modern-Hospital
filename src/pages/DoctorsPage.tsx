import { useMemo, useState } from 'react'
import BookAppointmentModal from '../components/layout/BookAppointmentModal'
import { Link } from 'react-router-dom'
import { doctorProfiles, type DoctorDetail } from '../data/DoctorsDetail'


interface DoctorCardProps {
  doctor: DoctorDetail
  onBook: (doctor: DoctorDetail) => void
}

function DoctorCard({ doctor, onBook }: DoctorCardProps) {
  return (
    <div className="group grid grid-cols-1 gap-6 sm:grid-cols-[200px_1fr]">
      {/* Photo — blue overlay only on this, triggered by hover anywhere on card */}
      <Link
        to={doctor.href}
        className="relative block h-72 w-full overflow-hidden rounded-lg bg-gray-100 sm:h-full"
      >
        <img
          src={doctor.photo}
          alt={doctor.name}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className=" cursor-pointer absolute inset-0 flex items-center justify-center bg-sky-600/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="text-sm font-semibold  tracking-wide text-white">
            View Profile
          </span>
        </div>
      </Link>

      {/* Info */}
      <div>
        <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
        <p className="mt-1 text-sm text-gray-600">{doctor.title}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-sky-500 px-3 py-1 text-xs font-medium text-sky-600">
            {doctor.experienceYears}
          </span>
          {doctor.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-sky-500 px-3 py-1.5 text-xs font-medium text-sky-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-4 text-sm font-bold text-gray-800">Conditions / Specialities:</p>
        <p className="mt-0.5 text-sm text-gray-500">{doctor.conditions}</p>

        <p className="mt-3 text-sm font-bold text-gray-800">Languages Spoken:</p>
        <p className="mt-0.5 text-sm text-gray-500">{doctor.languages}</p>

        <a
          type="button"
          onClick={() => onBook(doctor)}

          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition-all hover:gap-2.5"
        >
          Book Appointment
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  )
}

function DoctorsPage() {
  const [query, setQuery] = useState('')
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorDetail | null>(null)

  const handleBook = (doctor: DoctorDetail) => {
    setSelectedDoctor(doctor)
    setIsBookingOpen(true)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return doctorProfiles
    return doctorProfiles.filter((d) => d.name.toLowerCase().includes(q))
  }, [query])

  return (
    <div className="">
      {/* Hero */}


      <section 
      data-hero-section
      className="relative h-[500px] w-full overflow-hidden">
        <img
          src="/bg-department.png"
          alt="Health Library"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Hero title */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-16">
          <h1 className="text-3xl font-bold leading-tight text-white lg:text-4xl">
            Our Doctors
            <br />
            &amp; Specialists
          </h1>
        </div>
      </section>
      {/* Doctors count + search */}
      <section className="mx-auto  px-6 py-10 lg:px-26">
        <div
          className="relative h-[250px] overflow-hidden bg-sky-500 rounded-md bg-cover bg-center"
          style={{
            backgroundImage: "url('/bg-pic-transparent.png')",
          }}
        >
          {/* Blue overlay */}
          <div className="absolute inset-0 bg-sky-500/70" />

          {/* Content */}
          <div className="relative z-10 flex h-full items-center px-8 sm:px-12 lg:px-[95px]">

            {/* LEFT SIDE */}
            <div className="flex items-center gap-10 lg:w-1/2">
              {/* Doctor count */}
              <span className="text-[96px] font-light leading-none tracking-tight text-white/40 sm:text-[110px] lg:text-[128px]">
                {doctorProfiles.length}
              </span>

              {/* Text beside count */}
              <h2 className="max-w-[260px] text-[24px] font-bold leading-[1.12] text-white sm:text-[27px] lg:text-[30px]">
                Well Experienced
                <br />
                Doctors
                <br />
                &amp; Specialities
              </h2>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex w-full flex-col lg:w-1/2 lg:items-start lg:pl-[65px]">
              <label
                htmlFor="doctor-search"
                className="mb-4 text-[22px] font-semibold leading-none text-white sm:text-[24px] lg:text-[20px]"
              >
                Search &amp; Find
              </label>

              <div className="relative w-full max-w-[450px]">
                <input
                  id="doctor-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by doctor name, department, language"
                  className="h-[48px] w-full rounded-md border-0 bg-white px-4 pr-12 text-[17px] text-gray-700 placeholder:text-gray-500 shadow-none outline-none focus:ring-0"
                />

                {/* Search icon */}
                <svg
                  className="absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="11" cy="11" r="7" />
                  <path
                    strokeLinecap="round"
                    d="M21 21l-4.35-4.35"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor list */}
      <section className="mx-auto  px-6 py-10 lg:px-26">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {filtered.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} onBook={handleBook} />
          ))}

          {filtered.length === 0 && (
            <p className="py-10 text-center justify-center items-center text-gray-400">
              No doctors match &quot;{query}&quot;.
            </p>
          )}
        </div>
      </section>

      <BookAppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialDoctorName={selectedDoctor?.name}
        initialDepartment={selectedDoctor?.tags?.[0]}
      />
    </div>
  )
}

export default DoctorsPage