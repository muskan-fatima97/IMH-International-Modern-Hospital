export interface EducationEntry {
  year: string
  title: string
  institution: string
}

export interface DoctorDetail {
  id: number
  name: string
  title: string
  photo: string
  experienceYears: string
  tags: string[]
  conditions: string
  languages: string
  href: string
  biography: string[]
  expertise: string[]
  education: EducationEntry[]
  affiliations: string[]
  research?: string[]
  awards?: string[]
  publications?: string[]
}

export const doctorProfiles: DoctorDetail[] = [
  {
    id: 1,
    name: 'Dr. Rohit Kumar',
    title: 'Medical Director and Specialist General Surgeon',
    photo: '/doctors/doctor_1766829684_242.jpg.webp',
    experienceYears: '20+ years of experience',
    tags: ['Bariatric Surgery and Weight loss Surgery', 'General & Laparoscopic Surgery'],
    conditions: 'Specialist General, Laparoscopic & Bariatric Surgeon',
    languages: 'English, Hindi, Russian',
    href: '/doctors/rohit-kumar',
    biography: [
      'Dr. Rohit Kumar is the Medical Director of International Modern Hospital and one of the most dynamic and experienced General Surgeons at IMH. He is fluent in Indian languages and Russian, enabling him to communicate effectively with a diverse patient population.',
      'He gathered his diverse skill set across India, Kazakhstan, France, Japan, and Greece, completing his primary medical education and specialized surgical training in these regions.',
      'He has completed numerous fellowships and certifications in advanced general surgical procedures, including a Fellowship in Minimal Access & Bariatric Surgery, a Fellowship in Surgical Gastroenterology & Oncology, and a Fellowship in Hepatobiliary & Pancreatic Surgery.',
      'With over 20 years of clinical experience across premium healthcare facilities in India and the UAE, Dr. Rohit has worked with renowned institutions, managing large caseloads while maintaining the highest standards of patient care.',
    ],
    expertise: [
      'Laparoscopic Ventral Hernia Repair', 'Laparoscopic Adrenalectomy', 'Fistula/Hemorrhoid Surgery',
      'Bariatric Surgery', 'Laparoscopic Surgery', 'Adjustable Gastric Banding', 'Roux-en-Y Gastric Bypass',
      'Sleeve Gastrectomy', 'Cholecystectomy', 'TEP/TAPP Hernia Repair', 'Appendectomy', 'Hernia Repairs',
    ],
    education: [
      { year: '2016', title: 'Laser Course', institution: 'Sharjah University Laser Training & Research Centre, UAE' },
      { year: '2013', title: 'Diploma in Interventional GI Endoscopy (Advanced)', institution: 'European Institute of Telesurgery (EITS), IRCAD' },
      { year: '2011', title: 'FIAGES', institution: 'Indian Association of Gastrointestinal Endo Surgeons' },
      { year: '2010-2011', title: 'FHBPS', institution: 'Hepato-biliary & Pancreatic Surgery, Chiba Medical University, Japan' },
      { year: '2009-2010', title: 'FIASGO', institution: 'Surgical Gastroenterology & Oncology, Athens Medical Center, Greece' },
      { year: '2007-2008', title: 'FMABS', institution: 'Minimal Access & Bariatric Surgery, Sir Ganga Ram Hospital, New Delhi, India' },
      { year: '2003-2006', title: 'MS (General Surgery)', institution: 'Army Hospital Research & Referral, Delhi, India' },
      { year: '1993-2000', title: 'MD', institution: 'Kazakh State Medical University, Almaty, Kazakhstan' },
    ],
    affiliations: [
      'International Association of Surgeons, Gastroenterologists & Oncologists (IASGO) – Life Member',
      'International Bariatric Club (IBC) – Life Member',
      'Association of Surgeons of India (ASI) – Life Member',
      'Indian Association of Colorectal Surgeons (IACRS) – Life Member',
      'Obesity Surgery Society of India (OSSI) – Life Member',
    ],
    research: [
      'Studies on TantalusR Gastric Pacing Device',
      'Seroma Study for Intra Peritoneal Onlay Mesh repair',
      'Comparative studies of Laparoscopic Adjustable Gastric Banding vs. Roux-en-Y Gastric Bypass',
    ],
    awards: ['Excellence in Bariatric Surgery Award, 2019'],
    publications: ['Quality of Life following Laparoscopic Fundoplication, Journal of Minimal Access Surgery'],
  },
  {
    id: 2,
    name: 'Dr. Anwar Kamel Oraby',
    title: 'Consultant General Surgeon',
    photo: '/doctors/doctor_1768303844_195.jpg.webp',
    experienceYears: '25+ years of experience',
    tags: ['Gastrointestinal Surgery', 'General & Laparoscopic Surgery', 'Bariatric Surgery and Weight loss Surgery'],
    conditions: 'Consultant General Surgeon',
    languages: 'English, Arabic',
    href: '/doctors/anwar-oraby',
    biography: [
      'Dr. Anwar Kamel Oraby is a Consultant General Surgeon with over 25 years of experience in gastrointestinal and laparoscopic surgery across Egypt and the UAE.',
      'He trained extensively in advanced GI surgical techniques and has led surgical departments at several major hospitals, known for his precision in complex abdominal procedures.',
      'Dr. Oraby has a strong track record managing high-risk GI cases and is regarded for his calm, methodical approach to both elective and emergency surgery.',
    ],
    expertise: [
      'Gastrointestinal Surgery', 'Colorectal Surgery', 'Laparoscopic Cholecystectomy', 'Bariatric Surgery',
      'Hernia Repair', 'Splenectomy', 'Emergency Abdominal Surgery',
    ],
    education: [
      { year: '2015', title: 'Fellowship in Advanced Laparoscopic Surgery', institution: 'Ain Shams University, Cairo, Egypt' },
      { year: '2008', title: 'MD General Surgery', institution: 'Cairo University, Egypt' },
      { year: '1999', title: 'MBBCh', institution: 'Cairo University, Egypt' },
    ],
    affiliations: [
      'Egyptian Society of Surgeons – Member',
      'International Federation for the Surgery of Obesity (IFSO) – Member',
      'Arab Board of General Surgery – Fellow',
    ],
    research: ['Outcomes of laparoscopic splenectomy in trauma patients'],
    awards: [],
    publications: [],
  },
  {
    id: 3,
    name: 'Dr. Rahul Chaudhary',
    title: 'HOD Cardiology, Consultant Cardiologist, Specialist Interventional Cardiology',
    photo: '/doctors/doctor_1768311778_319.jpg.webp',
    experienceYears: '12+ years of experience',
    tags: ['Cardiology'],
    conditions: 'Specialist Interventional Cardiologist, Consultant Cardiologist, Head of Cardiology',
    languages: 'English, Hindi, Malayalam, Nepali, Maithili, Bhojpuri',
    href: '/doctors/rahul-chaudhary',
    biography: [
      'Dr. Rahul Chaudhary is the Head of the Department of Cardiology at International Modern Hospital, specializing in interventional cardiology and complex coronary interventions.',
      'With over 12 years of experience, he has performed numerous angioplasties, pacemaker implants, and structural heart procedures, and is known for his patient-first approach to cardiac care.',
      'He has trained at leading cardiac centers in India and regularly participates in live case demonstrations and interventional cardiology workshops across the region.',
    ],
    expertise: [
      'Coronary Angioplasty', 'Pacemaker Implantation', 'Structural Heart Disease', 'Cardiac Catheterization',
      'Echocardiography', 'Heart Failure Management', 'Preventive Cardiology',
    ],
    education: [
      { year: '2018', title: 'DM Cardiology', institution: 'AIIMS, New Delhi, India' },
      { year: '2014', title: 'MD Internal Medicine', institution: 'King George\'s Medical University, Lucknow, India' },
      { year: '2010', title: 'MBBS', institution: 'King George\'s Medical University, Lucknow, India' },
    ],
    affiliations: [
      'Cardiological Society of India (CSI) – Member',
      'Indian College of Cardiology – Fellow',
      'Society of Cardiovascular Angiography & Interventions (SCAI) – Member',
    ],
    research: ['Registry study on primary angioplasty outcomes in South Asian patients'],
    awards: ['Young Cardiologist Award, CSI Annual Conference 2021'],
    publications: [],
  },
  {
    id: 4,
    name: 'Dr. Aisha Al Mansoori',
    title: 'Consultant Orthopedic Surgeon, Sports Medicine Specialist',
    photo: '/doctors/doctor_1768367249_870.jpg.webp',
    experienceYears: '15+ years of experience',
    tags: ['Orthopedics and Sports Medicine'],
    conditions: 'Consultant Orthopedic Surgeon, Specialist in Sports Injuries & Joint Replacement',
    languages: 'English, Arabic, French',
    href: '/doctors/aisha-al-mansoori',
    biography: [
      'Dr. Aisha Al Mansoori is a Consultant Orthopedic Surgeon specializing in sports medicine, arthroscopy, and joint replacement, with 15+ years of clinical experience across the UAE and Europe.',
      'She has a particular interest in treating athletes and active individuals, combining surgical expertise with structured rehabilitation planning to speed recovery and return to sport.',
      'Dr. Al Mansoori is known for her minimally invasive approach to knee and shoulder surgery, reducing recovery time for her patients.',
    ],
    expertise: [
      'Knee Arthroscopy', 'ACL Reconstruction', 'Shoulder Arthroscopy', 'Total Knee Replacement',
      'Total Hip Replacement', 'Sports Injury Management', 'Fracture Fixation',
    ],
    education: [
      { year: '2017', title: 'Fellowship in Sports Medicine', institution: 'University of Strasbourg, France' },
      { year: '2012', title: 'MS Orthopedics', institution: 'UAE University, Al Ain, UAE' },
      { year: '2008', title: 'MBBS', institution: 'UAE University, Al Ain, UAE' },
    ],
    affiliations: [
      'Emirates Orthopedic Society – Member',
      'International Society of Arthroscopy, Knee Surgery & Orthopaedic Sports Medicine (ISAKOS) – Member',
    ],
    research: ['Return-to-sport outcomes following ACL reconstruction in regional athletes'],
    awards: [],
    publications: [],
  },
  {
    id: 5,
    name: 'Dr. Faisal Ahmed',
    title: 'Consultant ENT Surgeon',
    photo: '/doctors/doctor_1768400947_728.jpg.webp',
    experienceYears: '18+ years of experience',
    tags: ['ENT'],
    conditions: 'Consultant ENT Surgeon, Specialist in Sinus & Airway Surgery',
    languages: 'English, Arabic, Urdu',
    href: '/doctors/faisal-ahmed',
    biography: [
      'Dr. Faisal Ahmed is a Consultant ENT Surgeon with 18+ years of experience in ear, nose, and throat conditions, including advanced endoscopic sinus and airway surgery.',
      'He has extensive experience managing both pediatric and adult ENT cases, from chronic sinusitis to complex head and neck procedures.',
      'Known for a thorough diagnostic approach, Dr. Ahmed places strong emphasis on patient education and non-surgical management wherever possible.',
    ],
    expertise: [
      'Endoscopic Sinus Surgery', 'Tonsillectomy & Adenoidectomy', 'Septoplasty', 'Hearing Loss Management',
      'Voice Disorders', 'Snoring & Sleep Apnea Surgery',
    ],
    education: [
      { year: '2010', title: 'Fellowship in Rhinology & Sinus Surgery', institution: 'Imperial College London, UK' },
      { year: '2005', title: 'MS ENT', institution: 'Dow University of Health Sciences, Karachi, Pakistan' },
      { year: '2000', title: 'MBBS', institution: 'Dow University of Health Sciences, Karachi, Pakistan' },
    ],
    affiliations: [
      'Pakistan Society of Otolaryngology – Member',
      'European Rhinologic Society – Member',
    ],
    research: [],
    awards: [],
    publications: [],
  },
  {
    id: 6,
    name: 'Dr. Meera Nair',
    title: 'Consultant Dermatologist',
    photo: '/doctors/doctor_1768466809_522.jpg.webp',
    experienceYears: '10+ years of experience',
    tags: ['Dermatology'],
    conditions: 'Consultant Dermatologist, Specialist in Cosmetic & Medical Dermatology',
    languages: 'English, Hindi, Malayalam',
    href: '/doctors/meera-nair',
    biography: [
      'Dr. Meera Nair is a Consultant Dermatologist with over 10 years of experience in medical, surgical, and cosmetic dermatology.',
      'She has a special interest in acne management, pigmentation disorders, and laser dermatology, and is known for tailoring treatment plans to individual skin types.',
      'Dr. Nair regularly attends international dermatology conferences to stay current with the latest advances in skin health and aesthetic treatments.',
    ],
    expertise: [
      'Acne & Scar Treatment', 'Laser Skin Resurfacing', 'Chemical Peels', 'Botox & Fillers',
      'Psoriasis Management', 'Skin Cancer Screening',
    ],
    education: [
      { year: '2016', title: 'Fellowship in Cosmetic Dermatology', institution: 'National Skin Centre, Singapore' },
      { year: '2013', title: 'MD Dermatology', institution: 'Kasturba Medical College, Manipal, India' },
      { year: '2009', title: 'MBBS', institution: 'Kasturba Medical College, Manipal, India' },
    ],
    affiliations: [
      'Indian Association of Dermatologists, Venereologists and Leprologists (IADVL) – Member',
      'American Academy of Dermatology (AAD) – International Member',
    ],
    research: [],
    awards: [],
    publications: [],
  },
  {
    id: 7,
    name: 'Dr. Omar Siddiqui',
    title: 'Consultant Neurologist',
    photo: '/doctors/doctor_1768468588_463.jpg.webp',
    experienceYears: '14+ years of experience',
    tags: ['Neurology'],
    conditions: 'Consultant Neurologist, Specialist in Stroke & Movement Disorders',
    languages: 'English, Arabic, Urdu, Hindi',
    href: '/doctors/omar-siddiqui',
    biography: [
      'Dr. Omar Siddiqui is a Consultant Neurologist with 14+ years of experience diagnosing and managing complex neurological conditions, with a special focus on stroke and movement disorders.',
      'He has led acute stroke response protocols at several hospitals and is experienced in EEG and EMG-based diagnostics.',
      'Dr. Siddiqui is committed to a multidisciplinary approach, working closely with physiotherapy and rehabilitation teams for optimal patient outcomes.',
    ],
    expertise: [
      'Stroke Management', 'Epilepsy Treatment', 'Parkinson\'s Disease', 'Migraine & Headache Disorders',
      'EEG/EMG Diagnostics', 'Multiple Sclerosis',
    ],
    education: [
      { year: '2014', title: 'Fellowship in Stroke Medicine', institution: 'National Hospital for Neurology, London, UK' },
      { year: '2010', title: 'DM Neurology', institution: 'AIIMS, New Delhi, India' },
      { year: '2005', title: 'MBBS', institution: 'Aga Khan University, Karachi, Pakistan' },
    ],
    affiliations: [
      'World Stroke Organization – Member',
      'American Academy of Neurology (AAN) – International Member',
    ],
    research: ['Time-to-treatment outcomes in acute ischemic stroke, regional cohort study'],
    awards: [],
    publications: [],
  },
  {
    id: 8,
    name: 'Dr. Priya Sharma',
    title: 'Consultant Pediatrician & Neonatologist',
    photo: '/doctors/doctor_1768474941_440.jpg.webp',
    experienceYears: '16+ years of experience',
    tags: ['Pediatrics and Neonatology'],
    conditions: 'Consultant Pediatrician, Specialist in Neonatal Intensive Care',
    languages: 'English, Hindi, Punjabi',
    href: '/doctors/priya-sharma',
    biography: [
      'Dr. Priya Sharma is a Consultant Pediatrician and Neonatologist with 16+ years of experience caring for newborns, infants, and children.',
      'She has extensive NICU experience managing premature and critically ill newborns, and is passionate about early childhood development and preventive care.',
      'Dr. Sharma is known among families for her warm, reassuring manner and clear communication with both children and parents.',
    ],
    expertise: [
      'Neonatal Intensive Care', 'Premature Baby Care', 'Childhood Vaccinations', 'Growth & Development Monitoring',
      'Pediatric Infectious Disease', 'Newborn Screening',
    ],
    education: [
      { year: '2013', title: 'Fellowship in Neonatology', institution: 'Great Ormond Street Hospital, London, UK' },
      { year: '2009', title: 'MD Pediatrics', institution: 'Maulana Azad Medical College, New Delhi, India' },
      { year: '2004', title: 'MBBS', institution: 'Maulana Azad Medical College, New Delhi, India' },
    ],
    affiliations: [
      'Indian Academy of Pediatrics (IAP) – Life Member',
      'National Neonatology Forum of India – Member',
    ],
    research: [],
    awards: ['Best Neonatal Care Team Award, IMH, 2022'],
    publications: [],
  },
]