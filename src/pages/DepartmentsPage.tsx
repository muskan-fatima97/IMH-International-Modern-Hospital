import React, { useState, useMemo } from "react"
import { departments } from "../data/Departments"

export default function DepartmentsPage() {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    if (!query.trim()) return departments

    return departments.filter((department) =>
      department.name.toLowerCase().includes(query.toLowerCase())
    )
  }, [query])

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section
        data-hero-section
        className="relative h-[500px] w-full overflow-hidden"
      >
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
            Our Departments
            <br />
            &amp; Specialists
          </h1>
        </div>
      </section>

      {/* STICKY SEARCH BAR */}
      <section className="mx-auto px-6 pt-10 pb-5 lg:px-26">
        <div
          className="relative h-[250px] overflow-hidden bg-sky-500 rounded-md bg-cover bg-center"
          style={{
            backgroundImage: "url('/bg-pic-transparent.png')",
          }}
        >
          {/* Blue overlay */}
          <div className="absolute inset-0 bg-sky-500/60" />

          {/* Content */}
          <div className="relative z-10 flex h-full items-center px-8 sm:px-12 lg:px-[95px]">

            {/* LEFT SIDE */}
            <div className="flex items-center gap-10 lg:w-1/2">
              {/* Doctor count */}
              <span className="text-[96px] leading-none tracking-tight text-white/40 sm:text-[110px] lg:text-[128px]">
                {departments.length}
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

      {/* DEPARTMENT GRID */}
      <section className="mx-auto  px-6 py-10 lg:px-26">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {filtered.map((department) => (
            <a
              key={department.slug}
              href={`/departments/${department.slug}`}
              className="group flex flex-col items-center rounded-xl border border-slate-100 bg-white px-6 py-9 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <img
                src={department.image}
                alt={department.name}
                width={50}
                height={50}
                className="mb-4 object-contain"
                style={{ height: "auto", width: "50px" }}
              />

              <span className="flex-1 text-[15px] font-semibold leading-snug text-slate-800">
                {department.name}
              </span>
            </a>
          ))}

          {filtered.length === 0 && (
            <p className="col-span-full py-10 text-center text-slate-400">
              No departments match “{query}”.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}