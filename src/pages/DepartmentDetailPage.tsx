import { useParams } from "react-router-dom"
import { departments } from "../data/Departments"

export default function DepartmentDetail() {
  const { slug } = useParams<{ slug: string }>()

  const department = departments.find(
    (item) => item.slug === slug
  )

  if (!department) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-700">
            Department Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            The department you are looking for does not exist.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative h-[500px] w-full overflow-hidden">

        <img
          src={department.heroImage}
          alt={department.name}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-16">

          <div>

            <h1 className="text-3xl font-bold leading-tight text-white lg:text-4xl">
              {department.name}
            </h1>

            <p className="mt-4 text-sm text-white/90">
              DEPARTMENTS
              <span className="mx-2">&gt;&gt;</span>
              {department.name}
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <main className="mx-auto max-w-5xl px-6 py-12">


        {/* =================================================
            INTRODUCTION CARD
        ================================================== */}

        <section className="mb-12">

          <div className="grid overflow-hidden rounded-md bg-sky-100 md:grid-cols-[220px_1fr]">

            {/* Department Image */}
            <div className="flex items-center justify-center bg-white p-8">

              <img
                src={department.image}
                alt={department.name}
                className="h-32 w-32 object-contain"
              />

            </div>


            {/* Department Summary */}
            <div className="p-8">

              <p className="mb-4 text-sm font-medium text-gray-500">
                International Modern Hospital
              </p>

              <h2 className="mb-4 text-2xl font-bold text-gray-800">
                {department.name}
              </h2>

              <p className="leading-7 text-gray-600">
                {department.description}
              </p>

            </div>

          </div>

        </section>



        {/* =================================================
            ABOUT DEPARTMENT
        ================================================== */}

        {/* <section className="mb-12">

          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            About {department.name}
          </h2>

          <div className="space-y-4">

            {department.description.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15px] leading-7 text-gray-600"
              >
                {paragraph}
              </p>
            ))}

          </div>

        </section> */}



        {/* =================================================
            SERVICES & TREATMENTS
        ================================================== */}

        {/* <section className="mb-12">

          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            Services &amp; Treatments
          </h2>

          <div className="flex flex-wrap gap-2">

            {department.treatments.map((treatment, index) => (
              <span
                key={index}
                className="rounded border border-sky-400 px-3 py-2 text-sm text-sky-600 transition-colors hover:bg-sky-500 hover:text-white"
              >
                {treatment}
              </span>
            ))}

          </div>

        </section> */}



        {/* =================================================
            EXPERTISE
        ================================================== */}

        {/* <section className="mb-12">

          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            Areas of Expertise
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">

            {department.expertise.map((item, index) => (
              <div
                key={index}
                className="rounded-md border border-gray-200 bg-gray-50 p-5"
              >

                <h3 className="font-semibold text-gray-800">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </section> */}



        {/* =================================================
            WHY CHOOSE US
        ================================================== */}

        {/* <section className="mb-12">

          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            Why Choose Our {department.name} Department?
          </h2>

          <div className="rounded-md bg-green-50 p-8">

            <div className="grid gap-6 sm:grid-cols-2">

              {department.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex gap-4"
                >

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500 text-sm font-bold text-white">
                    {index + 1}
                  </div>

                  <div>

                    <h3 className="font-semibold text-gray-800">
                      {highlight.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {highlight.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </section> */}



        {/* =================================================
            DOCTORS / SPECIALISTS
        ================================================== */}

        {/* <section className="mb-12">

          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            Our Doctors &amp; Specialists
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">

            {doctorProfiles.doctors.map((doctor, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-md bg-sky-100"
              >

                <div className="flex items-center gap-5 p-5">

                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-24 w-24 rounded-md bg-white object-cover"
                  />

                  <div>

                    <h3 className="font-bold text-gray-800">
                      {doctor.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-600">
                      {doctor.specialization}
                    </p>

                    <button
                      type="button"
                      className="mt-3 rounded bg-sky-500 px-4 py-2 text-xs font-medium text-white transition hover:bg-sky-600"
                    >
                      Book Appointment
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </section> */}



        {/* =================================================
            FACILITIES
        ================================================== */}

        {/* <section className="mb-12">

          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            Facilities &amp; Services
          </h2>

          <div className="rounded-md bg-sky-100 p-8">

            <ul className="space-y-3">

              {department.facilities.map((facility, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-sm text-gray-600"
                >

                  <span className="mt-1 text-sky-500">
                    •
                  </span>

                  <span>
                    {facility}
                  </span>

                </li>
              ))}

            </ul>

          </div>

        </section> */}



        {/* =================================================
            PATIENT CARE
        ================================================== */}

        {/* <section className="mb-12">

          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            Patient-Centered Care
          </h2>

          <div className="border border-gray-300 p-6">

            <p className="text-[15px] leading-7 text-gray-600">
              {department.patientCare}
            </p>

          </div>

        </section> */}



        {/* =================================================
            CALL TO ACTION
        ================================================== */}

        <section className="mb-8">

          <div className="rounded-md bg-sky-500 px-8 py-10 text-center">

            <h2 className="text-2xl font-bold text-white">
              Need Medical Assistance?
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/90">
              Our experienced medical team is here to provide
              professional care and personalized treatment.
            </p>

            <button
              type="button"
              className="mt-6 rounded bg-white px-6 py-3 text-sm font-semibold text-sky-600 transition hover:bg-gray-100"
            >
              Book an Appointment
            </button>

          </div>

        </section>


      </main>

    </div>
  )
}