
export interface Department {
  id: number
  name: string
  slug: string
}

export interface Doctor {
  id: number
  name: string
  specialty: string
  photo: string
  href: string
}

export interface PartnerLogo {
  id: number
  name: string
  logo: string
}

export interface Testimonial {
  id: number
  patientName: string
  thumbnail: string
  videoUrl: string
}

export interface BlogPreview {
  id: number
  title: string
  image: string
  href: string
}

export interface DoctorProfile {
  id: number
  name: string
  title: string // e.g. "Medical Director and Specialist General Surgeon"
  photo: string // direct path from /public, e.g. "/doctors/rohit-kumar.jpg"
  experienceYears: string // e.g. "20+ years of experience"
  tags: string[] // e.g. ["Bariatric Surgery and Weight loss Surgery", "General & Laparoscopic Surgery"]
  conditions: string
  languages: string
  href: string
}

export interface EducationEntry {
  year: string        // e.g. '2016' or '2010-2011'
  title: string        // e.g. 'Laser Course'
  institution: string  // e.g. 'Sharjah University Laser Training & Research Centre, UAE'
}

export interface DoctorDetail extends DoctorProfile {
  heroImage?: string          // optional wider photo for the banner; falls back to `photo`
  biography: string[]         // one string per paragraph
  expertise: string[]         // chip labels
  education: EducationEntry[] // rendered newest-first, as in the screenshot
  affiliations: string[]
  research?: string[]
  awards?: string[]
  publications?: string[]
}