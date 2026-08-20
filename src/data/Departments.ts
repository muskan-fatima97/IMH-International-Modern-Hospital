export interface Education {
  year: string
  title: string
  institution: string
}

export interface Department {
  name: string
  slug: string
  image: string
  heroImage: string

  designation: string
  experience: string
  languages: string

  description: string

  expertise: string[]

  education: Education[]

  affiliations: string[]

  research: string[]
}

export const departments: Department[] = [
  {
    name: "Anesthesia",
    slug: "anesthesia",
    image: "/department/anesthesia.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Anesthesiologist",
    experience: "15+ years of experience",
    languages: "English, Hindi, Urdu",

    description:
      "The Anesthesia department provides comprehensive anesthesia and perioperative care for patients undergoing surgical and diagnostic procedures. The team focuses on patient safety, effective pain management, and individualized anesthesia planning.",

    expertise: [
      "General Anesthesia",
      "Regional Anesthesia",
      "Spinal Anesthesia",
      "Epidural Anesthesia",
      "Pre-operative Assessment",
      "Post-operative Pain Management",
      "High-Risk Surgical Anesthesia",
      "Emergency Anesthesia",
    ],

    education: [
      {
        year: "2015",
        title: "MD in Anesthesiology",
        institution: "International Medical University",
      },
      {
        year: "2011",
        title: "Diploma in Anesthesia",
        institution: "Medical College and Research Center",
      },
      {
        year: "2008",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, International Society of Anesthesia",
      "Member, National Medical Association",
      "Member, Society of Critical Care Medicine",
    ],

    research: [
      "Perioperative patient safety",
      "Modern anesthesia techniques",
      "Post-operative pain management",
    ],
  },

  {
    name: "Bariatric Surgery and Weight loss Surgery",
    slug: "weight-loss-bariatric-surgery",
    image: "/department/weight-loss-bariatric-surgery.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Bariatric Surgeon",
    experience: "18+ years of experience",
    languages: "English, Hindi, Urdu, Arabic",

    description:
      "The Bariatric Surgery department provides comprehensive surgical and non-surgical weight management solutions for patients struggling with obesity and obesity-related conditions.",

    expertise: [
      "Gastric Bypass Surgery",
      "Sleeve Gastrectomy",
      "Weight Loss Surgery",
      "Endoscopic Weight-Loss Procedures",
      "Metabolic Surgery",
      "Obesity Management",
      "Revision Bariatric Surgery",
      "Post-Bariatric Care",
    ],

    education: [
      {
        year: "2012",
        title: "Fellowship in Bariatric Surgery",
        institution: "International Surgical Institute",
      },
      {
        year: "2008",
        title: "MS in General Surgery",
        institution: "University Medical College",
      },
      {
        year: "2004",
        title: "MBBS",
        institution: "Medical University",
      },
    ],

    affiliations: [
      "Member, International Federation for the Surgery of Obesity",
      "Member, International Society of Bariatric Surgery",
      "Member, National Surgical Association",
    ],

    research: [
      "Long-term outcomes of bariatric surgery",
      "Metabolic effects of weight-loss surgery",
      "Minimally invasive bariatric procedures",
    ],
  },

  {
    name: "Cardiology",
    slug: "cardiology-department",
    image: "/department/cardiology-department.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Cardiologist",
    experience: "20+ years of experience",
    languages: "English, Hindi, Urdu",

    description:
      "The Cardiology department provides comprehensive evaluation and treatment for cardiovascular diseases, including preventive cardiology, heart failure, hypertension, arrhythmias, and coronary artery disease.",

    expertise: [
      "Heart Failure Management",
      "Hypertension Management",
      "ECG Interpretation",
      "Cardiac Monitoring",
      "Coronary Artery Disease",
      "Cardiomyopathy",
      "Cardiac Risk Assessment",
      "Acute Coronary Syndrome",
    ],

    education: [
      {
        year: "2010",
        title: "MD in Cardiology",
        institution: "National Institute of Cardiac Sciences",
      },
      {
        year: "2006",
        title: "Diploma in Cardiology",
        institution: "Medical Research University",
      },
      {
        year: "2002",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, European Society of Cardiology",
      "Member, American College of Cardiology",
      "Member, National Cardiology Association",
    ],

    research: [
      "Cardiovascular risk prevention",
      "Heart failure management",
      "Hypertension and cardiovascular disease",
    ],
  },

  {
    name: "Critical Care and I.C.U",
    slug: "critical-care-department",
    image: "/department/critical-care-department.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Critical Care Specialist",
    experience: "17+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Critical Care and ICU department provides specialized care for critically ill patients requiring continuous monitoring, advanced life support, and multidisciplinary medical management.",

    expertise: [
      "Critical Care Medicine",
      "Mechanical Ventilation",
      "Septic Shock Management",
      "Acute Respiratory Failure",
      "Acute Kidney Injury",
      "Hemodynamic Monitoring",
      "Emergency Critical Care",
      "Post-operative ICU Care",
    ],

    education: [
      {
        year: "2011",
        title: "Fellowship in Critical Care Medicine",
        institution: "International Critical Care Institute",
      },
      {
        year: "2007",
        title: "MD in Internal Medicine",
        institution: "Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, Society of Critical Care Medicine",
      "Member, European Society of Intensive Care Medicine",
      "Member, National Medical Association",
    ],

    research: [
      "Critical illness management",
      "Mechanical ventilation strategies",
      "Sepsis and shock management",
    ],
  },

  {
    name: "Dietetics and Nutrition",
    slug: "healthy-heart",
    image: "/department/healthy-heart.png",
    heroImage: "/bg-about.png",

    designation: "Clinical Dietitian and Nutrition Specialist",
    experience: "12+ years of experience",
    languages: "English, Urdu, Hindi, Arabic",

    description:
      "The Dietetics and Nutrition department provides personalized nutritional assessment and dietary planning for patients with chronic diseases, metabolic conditions, obesity, and special nutritional needs.",

    expertise: [
      "Clinical Nutrition",
      "Weight Management",
      "Diabetes Meal Planning",
      "Cardiac Nutrition",
      "Renal Nutrition",
      "Pediatric Nutrition",
      "Nutrition Counseling",
      "Therapeutic Diet Planning",
    ],

    education: [
      {
        year: "2014",
        title: "MSc in Clinical Nutrition",
        institution: "Institute of Health Sciences",
      },
      {
        year: "2011",
        title: "BSc in Nutrition and Dietetics",
        institution: "University of Health Sciences",
      },
    ],

    affiliations: [
      "Member, International Nutrition Society",
      "Member, National Dietetic Association",
      "Member, Clinical Nutrition Association",
    ],

    research: [
      "Nutrition in chronic disease management",
      "Dietary approaches to diabetes",
      "Cardiovascular nutrition",
    ],
  },

  {
    name: "Dermatology",
    slug: "dermatology-clinic-dubai",
    image: "/department/dermatology-clinic-dubai.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Dermatologist",
    experience: "16+ years of experience",
    languages: "English, Hindi, Urdu",

    description:
      "The Dermatology department provides medical, surgical, and cosmetic dermatological care for patients of all ages, covering a wide range of skin, hair, and nail conditions.",

    expertise: [
      "Acne Treatment",
      "Eczema Management",
      "Psoriasis Treatment",
      "Hair and Scalp Disorders",
      "Skin Allergy Management",
      "Chemical Peels",
      "Botulinum Toxin Treatments",
      "Dermal Fillers",
    ],

    education: [
      {
        year: "2013",
        title: "MD in Dermatology",
        institution: "National Medical University",
      },
      {
        year: "2009",
        title: "Diploma in Dermatology",
        institution: "Institute of Dermatological Sciences",
      },
      {
        year: "2006",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, International Society of Dermatology",
      "Member, American Academy of Dermatology",
      "Member, National Dermatology Association",
    ],

    research: [
      "Acne and acne scarring",
      "Hair loss management",
      "Advances in cosmetic dermatology",
    ],
  },

  {
    name: "Dental",
    slug: "dental",
    image: "/department/dental.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Dental Specialist",
    experience: "14+ years of experience",
    languages: "English, Urdu, Hindi, Arabic",

    description:
      "The Dental department provides preventive, restorative, cosmetic, and surgical dental services using modern techniques and patient-centered treatment planning.",

    expertise: [
      "Dental Implants",
      "Dental Crowns",
      "Dental Bridges",
      "Dental Fillings",
      "Root Canal Treatment",
      "Dentures",
      "Dental Trauma",
      "Cosmetic Dentistry",
    ],

    education: [
      {
        year: "2012",
        title: "MDS in Dental Surgery",
        institution: "International Dental University",
      },
      {
        year: "2008",
        title: "BDS",
        institution: "College of Dental Sciences",
      },
    ],

    affiliations: [
      "Member, International Dental Association",
      "Member, National Dental Council",
      "Member, Cosmetic Dentistry Association",
    ],

    research: [
      "Modern dental implant techniques",
      "Digital dentistry",
      "Minimally invasive dental procedures",
    ],
  },

  {
    name: "ENT",
    slug: "ent-department",
    image: "/department/ent-department.png",
    heroImage: "/bg-about.png",

    designation: "Consultant ENT Specialist",
    experience: "15+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The ENT department provides comprehensive diagnosis and treatment for disorders affecting the ear, nose, throat, and related head and neck structures.",

    expertise: [
      "Endoscopic Sinus Surgery",
      "Adenoidectomy",
      "Tonsil Surgery",
      "Hearing Assessment",
      "Nasal Disorders",
      "Ear Infections",
      "Balance Disorders",
      "Foreign Body Removal",
    ],

    education: [
      {
        year: "2013",
        title: "MS in ENT",
        institution: "National Medical University",
      },
      {
        year: "2009",
        title: "Diploma in Otorhinolaryngology",
        institution: "Medical College",
      },
      {
        year: "2006",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, International ENT Association",
      "Member, American Academy of Otolaryngology",
      "Member, National Medical Association",
    ],

    research: [
      "Endoscopic sinus surgery",
      "Hearing disorders",
      "Minimally invasive ENT procedures",
    ],
  },

  {
    name: "Endocrinology",
    slug: "department-endocrinology",
    image: "/department/departments-endocrinology-icon-1767770478228.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Endocrinologist",
    experience: "15+ years of experience",
    languages: "English, Hindi, Urdu",

    description:
      "The Endocrinology department specializes in the diagnosis and management of hormonal, metabolic, and endocrine disorders including diabetes, thyroid disease, and adrenal conditions.",

    expertise: [
      "Diabetes Management",
      "Thyroid Disorders",
      "Hormonal Disorders",
      "Adrenal Disorders",
      "Pituitary Disorders",
      "Metabolic Disorders",
      "Diabetic Complications",
      "Endocrine Tumors",
    ],

    education: [
      {
        year: "2012",
        title: "MD in Endocrinology",
        institution: "National Medical University",
      },
      {
        year: "2008",
        title: "MD in Internal Medicine",
        institution: "Medical University",
      },
      {
        year: "2004",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, Endocrine Society",
      "Member, International Diabetes Federation",
      "Member, National Endocrinology Association",
    ],

    research: [
      "Diabetes management",
      "Metabolic disorders",
      "Hormonal imbalance",
    ],
  },

  {
    name: "Emergency Medicine",
    slug: "emergency-medicine",
    image: "/department/departments-emergency-medicine-icon-1767770488072.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Emergency Medicine Specialist",
    experience: "16+ years of experience",
    languages: "English, Urdu, Hindi, Arabic",

    description:
      "The Emergency Medicine department provides rapid assessment, stabilization, diagnosis, and treatment for patients presenting with acute illnesses and injuries.",

    expertise: [
      "Emergency Assessment",
      "Trauma Management",
      "Cardiac Emergencies",
      "Stroke Emergencies",
      "Acute Respiratory Emergencies",
      "Fracture Management",
      "Emergency Procedures",
      "Critical Stabilization",
    ],

    education: [
      {
        year: "2011",
        title: "MD in Emergency Medicine",
        institution: "International Emergency Medicine Institute",
      },
      {
        year: "2007",
        title: "Diploma in Emergency Medicine",
        institution: "Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, International Federation for Emergency Medicine",
      "Member, American College of Emergency Physicians",
      "Member, National Emergency Medicine Association",
    ],

    research: [
      "Emergency care optimization",
      "Trauma management",
      "Emergency cardiovascular care",
    ],
  },

  {
    name: "Family Medicine",
    slug: "family-medicine",
    image: "/department/departments-family-medicine-icon-1767770582723.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Family Physician",
    experience: "14+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Family Medicine department provides continuous and comprehensive healthcare for individuals and families across all stages of life.",

    expertise: [
      "Primary Healthcare",
      "Preventive Medicine",
      "Chronic Disease Management",
      "Health Screening",
      "Adult Medicine",
      "Pediatric Primary Care",
      "Women's Health",
      "Lifestyle Counseling",
    ],

    education: [
      {
        year: "2013",
        title: "MD in Family Medicine",
        institution: "National Medical University",
      },
      {
        year: "2008",
        title: "Diploma in Family Medicine",
        institution: "Institute of Family Health",
      },
      {
        year: "2005",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, World Organization of Family Doctors",
      "Member, National Family Medicine Association",
      "Member, Primary Care Medical Society",
    ],

    research: [
      "Preventive healthcare",
      "Chronic disease management",
      "Primary care delivery",
    ],
  },

  {
    name: "Gastrointestinal Surgery",
    slug: "gastrointestinal-surgery",
    image: "/department/departments-gastrointestinal-surgery-icon-1767770747046.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Gastrointestinal Surgeon",
    experience: "20+ years of experience",
    languages: "English, Hindi, Urdu",

    description:
      "The Gastrointestinal Surgery department provides advanced surgical treatment for disorders of the gastrointestinal tract, liver, gallbladder, pancreas, and related organs.",

    expertise: [
      "Gastrointestinal Surgery",
      "Laparoscopic Surgery",
      "Gallbladder Surgery",
      "Hernia Repair",
      "Gastric Surgery",
      "Bowel Surgery",
      "GI Cancer Surgery",
      "Endoscopic Procedures",
    ],

    education: [
      {
        year: "2010",
        title: "Fellowship in Gastrointestinal Surgery",
        institution: "International Surgical Institute",
      },
      {
        year: "2005",
        title: "MS in General Surgery",
        institution: "National Medical University",
      },
      {
        year: "2001",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, International Society of Gastrointestinal Surgery",
      "Member, Association of Surgeons",
      "Member, Society of Laparoscopic Surgeons",
    ],

    research: [
      "Minimally invasive gastrointestinal surgery",
      "Laparoscopic procedures",
      "GI cancer surgery",
    ],
  },

  {
    name: "General & Laparoscopic Surgery",
    slug: "general-laparoscopic-surgery",
    image: "/department/departments-general-laparoscopic-surgery-icon-1767770852782.png",
    heroImage: "/bg-about.png",

    designation: "Consultant General and Laparoscopic Surgeon",
    experience: "18+ years of experience",
    languages: "English, Hindi, Urdu",

    description:
      "The General and Laparoscopic Surgery department provides conventional and minimally invasive surgical treatment for a broad range of conditions.",

    expertise: [
      "Laparoscopic Surgery",
      "Hernia Repair",
      "Appendectomy",
      "Gallbladder Surgery",
      "Abdominal Surgery",
      "Endoscopy",
      "Bowel Surgery",
      "Emergency General Surgery",
    ],

    education: [
      {
        year: "2011",
        title: "Fellowship in Laparoscopic Surgery",
        institution: "International Surgical Institute",
      },
      {
        year: "2006",
        title: "MS in General Surgery",
        institution: "Medical University",
      },
      {
        year: "2002",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, Association of Surgeons",
      "Member, Society of Laparoscopic Surgery",
      "Member, International Surgical Association",
    ],

    research: [
      "Laparoscopic surgery",
      "Minimally invasive abdominal surgery",
      "Enhanced surgical recovery",
    ],
  },

  {
    name: "Gastroenterology",
    slug: "gastroenterology",
    image: "/department/departments-gastrointestinal-surgery-icon-1767770747046.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Gastroenterologist",
    experience: "17+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Gastroenterology department provides diagnosis and treatment for diseases of the digestive system, liver, pancreas, and gastrointestinal tract.",

    expertise: [
      "Gastroscopy",
      "Colonoscopy",
      "GERD Management",
      "Gastritis",
      "Liver Disease",
      "Gallstones",
      "GI Bleeding",
      "Capsule Endoscopy",
    ],

    education: [
      {
        year: "2012",
        title: "MD in Gastroenterology",
        institution: "National Medical University",
      },
      {
        year: "2008",
        title: "MD in Internal Medicine",
        institution: "Medical University",
      },
      {
        year: "2004",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, American College of Gastroenterology",
      "Member, European Gastroenterology Association",
      "Member, National Gastroenterology Society",
    ],

    research: [
      "Digestive system disorders",
      "Endoscopic procedures",
      "Chronic liver disease",
    ],
  },

  {
    name: "Hematology",
    slug: "hematology",
    image: "/department/hematology-icon-1776257749650.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Hematologist",
    experience: "14+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Hematology department provides diagnosis and management of blood disorders, anemia, clotting disorders, and hematological conditions.",

    expertise: [
      "Anemia Management",
      "Blood Disorders",
      "Clotting Disorders",
      "Bleeding Disorders",
      "Blood Transfusion Management",
      "Hematological Investigations",
      "Cancer-Related Anemia",
      "Thrombotic Disorders",
    ],

    education: [
      {
        year: "2014",
        title: "MD in Hematology",
        institution: "National Medical University",
      },
      {
        year: "2009",
        title: "MD in Internal Medicine",
        institution: "Medical University",
      },
      {
        year: "2005",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, International Society of Hematology",
      "Member, European Hematology Association",
      "Member, National Hematology Society",
    ],

    research: [
      "Blood disorders",
      "Anemia management",
      "Thrombotic diseases",
    ],
  },

  {
    name: "Internal Medicine",
    slug: "internal-medicine",
    image: "/department/departments-internal-medicine-icon-1767771045471.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Internal Medicine Specialist",
    experience: "18+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Internal Medicine department provides comprehensive diagnosis and management of adult medical conditions with a focus on complex and chronic illnesses.",

    expertise: [
      "General Internal Medicine",
      "Diabetes Management",
      "Hypertension",
      "Respiratory Disorders",
      "Infectious Diseases",
      "Chronic Disease Management",
      "Preventive Medicine",
      "Complex Medical Conditions",
    ],

    education: [
      {
        year: "2010",
        title: "MD in Internal Medicine",
        institution: "National Medical University",
      },
      {
        year: "2006",
        title: "Diploma in Internal Medicine",
        institution: "Medical Institute",
      },
      {
        year: "2002",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, American College of Physicians",
      "Member, International Society of Internal Medicine",
      "Member, National Medical Association",
    ],

    research: [
      "Chronic disease management",
      "Preventive medicine",
      "Complex adult medical conditions",
    ],
  },

  {
    name: "Medical Oncology",
    slug: "medical-oncology",
    image: "/department/departments-medical-oncology-icon-1767771242707.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Medical Oncologist",
    experience: "16+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Medical Oncology department provides comprehensive cancer care including diagnosis, systemic therapy, supportive care, and multidisciplinary treatment planning.",

    expertise: [
      "Cancer Diagnosis",
      "Chemotherapy",
      "Cancer Pain Management",
      "Supportive Cancer Care",
      "Cancer-Related Anemia",
      "Breast Cancer Management",
      "Gastrointestinal Cancers",
      "Multidisciplinary Cancer Care",
    ],

    education: [
      {
        year: "2012",
        title: "MD in Medical Oncology",
        institution: "National Cancer Institute",
      },
      {
        year: "2007",
        title: "MD in Internal Medicine",
        institution: "Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, American Society of Clinical Oncology",
      "Member, European Society for Medical Oncology",
      "Member, National Oncology Society",
    ],

    research: [
      "Cancer treatment outcomes",
      "Supportive oncology",
      "Multidisciplinary cancer care",
    ],
  },

  {
    name: "Nephrology",
    slug: "nephrology",
    image: "/department/departments-nephrology-icon-1767771373414.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Nephrologist",
    experience: "17+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Nephrology department specializes in the diagnosis and management of kidney diseases, electrolyte disorders, hypertension, and renal failure.",

    expertise: [
      "Chronic Kidney Disease",
      "Acute Kidney Injury",
      "Hemodialysis",
      "Diabetic Kidney Disease",
      "Electrolyte Disorders",
      "Hypertension",
      "Glomerular Diseases",
      "Kidney Failure Management",
    ],

    education: [
      {
        year: "2011",
        title: "MD in Nephrology",
        institution: "National Medical University",
      },
      {
        year: "2007",
        title: "MD in Internal Medicine",
        institution: "Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, International Society of Nephrology",
      "Member, European Renal Association",
      "Member, National Nephrology Society",
    ],

    research: [
      "Chronic kidney disease",
      "Dialysis outcomes",
      "Diabetic nephropathy",
    ],
  },

  {
    name: "Neurology",
    slug: "neurology",
    image: "/department/departments-neuroscience-icon-1767771546407.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Neurologist",
    experience: "16+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Neurology department provides comprehensive diagnosis and management of neurological disorders affecting the brain, spinal cord, nerves, and muscles.",

    expertise: [
      "Stroke Management",
      "Epilepsy",
      "Headache Disorders",
      "Neuropathy",
      "Movement Disorders",
      "Multiple Sclerosis",
      "EEG",
      "EMG and Nerve Conduction Studies",
    ],

    education: [
      {
        year: "2012",
        title: "MD in Neurology",
        institution: "National Institute of Neurosciences",
      },
      {
        year: "2007",
        title: "MD in Internal Medicine",
        institution: "Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, American Academy of Neurology",
      "Member, International Neurological Association",
      "Member, National Neurology Society",
    ],

    research: [
      "Stroke management",
      "Epilepsy treatment",
      "Neurological rehabilitation",
    ],
  },

  {
    name: "Neuro Surgery",
    slug: "neuro-surgery",
    image: "/department/departments-neurosurgery-icon.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Neurosurgeon",
    experience: "19+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Neurosurgery department provides advanced surgical treatment for disorders affecting the brain, spine, spinal cord, and peripheral nervous system.",

    expertise: [
      "Brain Tumor Surgery",
      "Spine Surgery",
      "Endoscopic Spine Surgery",
      "Cervical Spine Surgery",
      "Lumbar Spine Surgery",
      "Head Injury Management",
      "Brain Abscess Surgery",
      "Minimally Invasive Neurosurgery",
    ],

    education: [
      {
        year: "2010",
        title: "Fellowship in Neurosurgery",
        institution: "International Neurosurgical Institute",
      },
      {
        year: "2005",
        title: "MS in Neurosurgery",
        institution: "National Medical University",
      },
      {
        year: "2001",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, World Federation of Neurosurgical Societies",
      "Member, American Association of Neurological Surgeons",
      "Member, National Neurosurgery Society",
    ],

    research: [
      "Minimally invasive spine surgery",
      "Brain tumor surgery",
      "Endoscopic neurosurgery",
    ],
  },

  {
    name: "Obstetrics and Gynecology",
    slug: "obstetrics-gynecology",
    image: "/department/departments-obstetrics-gynecology-icon-1767772617601.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Obstetrician and Gynecologist",
    experience: "18+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Obstetrics and Gynecology department provides comprehensive women's healthcare including pregnancy care, childbirth, reproductive health, and gynecological treatment.",

    expertise: [
      "Pregnancy Care",
      "High-Risk Pregnancy",
      "Cesarean Section",
      "Endometriosis",
      "Gynecological Surgery",
      "Women's Health",
      "Emergency Obstetric Care",
      "Laparoscopic Gynecological Surgery",
    ],

    education: [
      {
        year: "2011",
        title: "MD in Obstetrics and Gynecology",
        institution: "National Medical University",
      },
      {
        year: "2006",
        title: "Diploma in Obstetrics and Gynecology",
        institution: "Medical University",
      },
      {
        year: "2002",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, International Federation of Gynecology",
      "Member, Royal College of Obstetricians and Gynecologists",
      "Member, National Obstetrics Society",
    ],

    research: [
      "High-risk pregnancy management",
      "Minimally invasive gynecological surgery",
      "Maternal healthcare",
    ],
  },

  {
    name: "Orthopedics and Sports Medicine",
    slug: "orthopedics-sports-medicine",
    image: "/department/orthopedics-orthopedic-surgery-sports-medicine-icon-1767772713559.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Orthopedic and Sports Medicine Specialist",
    experience: "18+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Orthopedics and Sports Medicine department provides comprehensive treatment for musculoskeletal injuries, joint disorders, sports injuries, and orthopedic conditions.",

    expertise: [
      "Sports Injuries",
      "ACL Reconstruction",
      "Fracture Fixation",
      "Joint Replacement",
      "Hip Replacement",
      "Shoulder Disorders",
      "Knee Disorders",
      "Foot and Ankle Surgery",
    ],

    education: [
      {
        year: "2011",
        title: "Fellowship in Orthopedic Surgery",
        institution: "International Orthopedic Institute",
      },
      {
        year: "2006",
        title: "MS in Orthopedics",
        institution: "National Medical University",
      },
      {
        year: "2002",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, American Academy of Orthopaedic Surgeons",
      "Member, International Orthopedic Association",
      "Member, Sports Medicine Society",
    ],

    research: [
      "Sports injury management",
      "Joint replacement surgery",
      "Minimally invasive orthopedic procedures",
    ],
  },

  {
    name: "Ophthalmology",
    slug: "ophthalmology",
    image: "/department/departments-ophthalmology-icon-1767772914485.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Ophthalmologist",
    experience: "15+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Ophthalmology department provides comprehensive eye care including diagnosis and treatment of eye diseases, vision disorders, and surgical conditions.",

    expertise: [
      "Cataract Surgery",
      "Glaucoma Management",
      "Diabetic Eye Screening",
      "Retinal Imaging",
      "Fundus Photography",
      "Eye Disease Management",
      "Retinal Disorders",
      "Vision Assessment",
    ],

    education: [
      {
        year: "2013",
        title: "MD in Ophthalmology",
        institution: "National Eye Institute",
      },
      {
        year: "2008",
        title: "Diploma in Ophthalmology",
        institution: "Medical University",
      },
      {
        year: "2005",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, American Academy of Ophthalmology",
      "Member, International Council of Ophthalmology",
      "Member, National Ophthalmology Society",
    ],

    research: [
      "Cataract surgery",
      "Diabetic retinopathy",
      "Glaucoma management",
    ],
  },

  {
    name: "Pediatric Surgery",
    slug: "pediatric-surgery",
    image: "/department/departments-pediatric-surgery-icon-1767775921373.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Pediatric Surgeon",
    experience: "16+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Pediatric Surgery department provides specialized surgical care for infants, children, and adolescents with congenital and acquired surgical conditions.",

    expertise: [
      "Pediatric Surgery",
      "Day-Care Pediatric Surgery",
      "Pediatric GI Surgery",
      "Foreign Body Removal",
      "Congenital Conditions",
      "Hernia Surgery",
      "Bowel Surgery",
      "Minimally Invasive Pediatric Surgery",
    ],

    education: [
      {
        year: "2012",
        title: "Fellowship in Pediatric Surgery",
        institution: "International Pediatric Surgery Institute",
      },
      {
        year: "2007",
        title: "MS in Pediatric Surgery",
        institution: "National Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, International Pediatric Surgical Association",
      "Member, European Pediatric Surgeons Association",
      "Member, National Pediatric Surgery Society",
    ],

    research: [
      "Minimally invasive pediatric surgery",
      "Congenital surgical conditions",
      "Pediatric gastrointestinal surgery",
    ],
  },

  {
    name: "Pulmonology",
    slug: "pulmonology",
    image: "/department/departments-pulmonology-icon-1767776013607.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Pulmonologist",
    experience: "17+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Pulmonology department provides diagnosis and treatment for respiratory and lung disorders ranging from asthma and COPD to complex pulmonary diseases.",

    expertise: [
      "Asthma Management",
      "COPD Management",
      "Bronchiectasis",
      "Respiratory Failure",
      "Sleep Disorders",
      "Pulmonary Infections",
      "Respiratory Function Testing",
      "Chronic Lung Disease",
    ],

    education: [
      {
        year: "2012",
        title: "MD in Pulmonology",
        institution: "National Respiratory Institute",
      },
      {
        year: "2007",
        title: "MD in Internal Medicine",
        institution: "Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, European Respiratory Society",
      "Member, American Thoracic Society",
      "Member, National Pulmonology Society",
    ],

    research: [
      "Asthma management",
      "COPD treatment",
      "Chronic respiratory diseases",
    ],
  },

  {
    name: "Psychiatry",
    slug: "psychiatry",
    image: "/department/departments-psychiatry-icon-1767776090155.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Psychiatrist",
    experience: "14+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Psychiatry department provides confidential assessment and evidence-based treatment for a broad range of mental health and behavioral conditions.",

    expertise: [
      "Mental Health Assessment",
      "Anxiety Disorders",
      "Depression Management",
      "Stress Management",
      "Sleep Disorders",
      "Behavioral Disorders",
      "Psychiatric Counseling",
      "Child and Adolescent Psychiatry",
    ],

    education: [
      {
        year: "2013",
        title: "MD in Psychiatry",
        institution: "National Institute of Mental Health",
      },
      {
        year: "2008",
        title: "Diploma in Psychiatry",
        institution: "Medical University",
      },
      {
        year: "2005",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, World Psychiatric Association",
      "Member, American Psychiatric Association",
      "Member, National Psychiatry Society",
    ],

    research: [
      "Depression and anxiety",
      "Behavioral health",
      "Mental health awareness",
    ],
  },

  {
    name: "Plastic Surgery",
    slug: "plastic-surgery",
    image: "/department/departments-plastic-surgery-icon-1767776209928.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Plastic Surgeon",
    experience: "17+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Plastic Surgery department provides reconstructive and aesthetic surgical procedures with a focus on safety, natural outcomes, and individualized treatment planning.",

    expertise: [
      "Breast Surgery",
      "Blepharoplasty",
      "Body Contouring",
      "Breast Augmentation",
      "Breast Reduction",
      "Abdominoplasty",
      "Scar Revision",
      "Reconstructive Surgery",
    ],

    education: [
      {
        year: "2011",
        title: "Fellowship in Plastic Surgery",
        institution: "International Plastic Surgery Institute",
      },
      {
        year: "2006",
        title: "MS in Plastic Surgery",
        institution: "National Medical University",
      },
      {
        year: "2002",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, International Society of Aesthetic Plastic Surgery",
      "Member, American Society of Plastic Surgeons",
      "Member, National Plastic Surgery Association",
    ],

    research: [
      "Reconstructive surgery",
      "Aesthetic surgery",
      "Body contouring procedures",
    ],
  },

  {
    name: "Physiotherapy",
    slug: "physiotherapy",
    image: "/department/departments-physiotherapy-dubai-icon-1767776312483.png",
    heroImage: "/bg-about.png",

    designation: "Senior Physiotherapist",
    experience: "12+ years of experience",
    languages: "English, Urdu, Hindi, Arabic",

    description:
      "The Physiotherapy department provides rehabilitation programs designed to improve mobility, strength, function, and quality of life following injury, surgery, or chronic conditions.",

    expertise: [
      "Musculoskeletal Rehabilitation",
      "Sports Rehabilitation",
      "Post-operative Rehabilitation",
      "Back Pain Management",
      "Joint Rehabilitation",
      "Neurological Rehabilitation",
      "Exercise Therapy",
      "Pain Management",
    ],

    education: [
      {
        year: "2014",
        title: "MSc in Physiotherapy",
        institution: "Institute of Rehabilitation Sciences",
      },
      {
        year: "2011",
        title: "Bachelor of Physiotherapy",
        institution: "University of Health Sciences",
      },
    ],

    affiliations: [
      "Member, World Confederation for Physical Therapy",
      "Member, National Physiotherapy Association",
      "Member, Sports Rehabilitation Society",
    ],

    research: [
      "Post-operative rehabilitation",
      "Sports injury recovery",
      "Musculoskeletal rehabilitation",
    ],
  },

  {
    name: "Pathology",
    slug: "pathology",
    image: "/department/departments-pathology-icon-1767776483148.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Pathologist",
    experience: "16+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Pathology department provides laboratory and diagnostic services supporting the accurate diagnosis and monitoring of a wide range of medical conditions.",

    expertise: [
      "Histopathology",
      "Cancer Diagnosis",
      "Clinical Pathology",
      "Blood Testing",
      "Biopsy Analysis",
      "Cytology",
      "Laboratory Medicine",
      "Diagnostic Pathology",
    ],

    education: [
      {
        year: "2012",
        title: "MD in Pathology",
        institution: "National Medical University",
      },
      {
        year: "2007",
        title: "Diploma in Pathology",
        institution: "Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, International Society of Pathology",
      "Member, American Society for Clinical Pathology",
      "Member, National Pathology Association",
    ],

    research: [
      "Cancer histopathology",
      "Diagnostic pathology",
      "Laboratory medicine",
    ],
  },

  {
    name: "Pediatrics and Neonatology",
    slug: "pediatrics-neonatology",
    image: "/department/pediatrics-neonatology-icon-1767776598447.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Pediatrician and Neonatologist",
    experience: "16+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Pediatrics and Neonatology department provides comprehensive healthcare for newborns, infants, children, and adolescents, including preventive and specialized care.",

    expertise: [
      "Newborn Care",
      "Pediatric Care",
      "Growth Monitoring",
      "Childhood Infections",
      "Developmental Assessment",
      "Neonatal Care",
      "Pediatric Nutrition",
      "Vaccination Counseling",
    ],

    education: [
      {
        year: "2012",
        title: "MD in Pediatrics",
        institution: "National Pediatric Institute",
      },
      {
        year: "2008",
        title: "Fellowship in Neonatology",
        institution: "Children's Medical Center",
      },
      {
        year: "2004",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, American Academy of Pediatrics",
      "Member, International Pediatric Association",
      "Member, National Pediatric Society",
    ],

    research: [
      "Newborn care",
      "Childhood development",
      "Pediatric nutrition",
    ],
  },

  {
    name: "Radiology",
    slug: "radiology",
    image: "/department/departments-radiology-icon-1767776685289.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Radiologist",
    experience: "17+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Radiology department provides advanced diagnostic imaging services to support accurate diagnosis and treatment planning across multiple medical specialties.",

    expertise: [
      "MRI",
      "CT Scan",
      "Ultrasound",
      "X-Ray",
      "Fluoroscopy",
      "Emergency Imaging",
      "Musculoskeletal Imaging",
      "Abdominal Imaging",
    ],

    education: [
      {
        year: "2011",
        title: "MD in Radiology",
        institution: "National Radiology Institute",
      },
      {
        year: "2007",
        title: "Diploma in Diagnostic Radiology",
        institution: "Medical University",
      },
      {
        year: "2003",
        title: "MBBS",
        institution: "University Medical College",
      },
    ],

    affiliations: [
      "Member, Radiological Society",
      "Member, European Society of Radiology",
      "Member, National Radiology Association",
    ],

    research: [
      "Advanced diagnostic imaging",
      "Emergency radiology",
      "Musculoskeletal imaging",
    ],
  },

  {
    name: "Urology",
    slug: "urology",
    image: "/department/departments-urology-icon-1767776799570.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Urologist",
    experience: "18+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Urology department provides diagnosis and treatment for conditions affecting the urinary system and male reproductive system using medical, endoscopic, and surgical approaches.",

    expertise: [
      "Kidney Stones",
      "Bladder Disorders",
      "Benign Prostatic Hyperplasia",
      "Urological Cancer",
      "Endoscopic Urology",
      "Urinary Tract Disorders",
      "Prostate Disorders",
      "Minimally Invasive Urology",
    ],

    education: [
      {
        year: "2010",
        title: "MS in Urology",
        institution: "National Medical University",
      },
      {
        year: "2005",
        title: "Fellowship in Urological Surgery",
        institution: "International Urology Institute",
      },
      {
        year: "2001",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, European Association of Urology",
      "Member, American Urological Association",
      "Member, National Urology Society",
    ],

    research: [
      "Minimally invasive urology",
      "Kidney stone treatment",
      "Prostate disorders",
    ],
  },

  {
    name: "Vascular Surgery",
    slug: "vascular-surgery-icon.",
    image: "/department/vascular-surgery-icon.png",
    heroImage: "/bg-about.png",

    designation: "Consultant Vascular Surgeon",
    experience: "17+ years of experience",
    languages: "English, Urdu, Hindi",

    description:
      "The Vascular Surgery department provides comprehensive diagnosis and treatment for diseases affecting arteries, veins, and the vascular system.",

    expertise: [
      "Vascular Surgery",
      "Varicose Vein Treatment",
      "Endovascular Procedures",
      "Carotid Artery Disease",
      "Aneurysm Repair",
      "Deep Vein Thrombosis",
      "Peripheral Arterial Disease",
      "Endovenous Laser Treatment",
    ],

    education: [
      {
        year: "2011",
        title: "Fellowship in Vascular Surgery",
        institution: "International Vascular Institute",
      },
      {
        year: "2006",
        title: "MS in General Surgery",
        institution: "National Medical University",
      },
      {
        year: "2002",
        title: "MBBS",
        institution: "Medical College",
      },
    ],

    affiliations: [
      "Member, Society for Vascular Surgery",
      "Member, European Society for Vascular Surgery",
      "Member, National Vascular Surgery Association",
    ],

    research: [
      "Endovascular vascular procedures",
      "Varicose vein treatment",
      "Peripheral vascular disease",
    ],
  },
]