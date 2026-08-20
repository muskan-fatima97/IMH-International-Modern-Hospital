import React, { useState } from 'react'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

const treatments = [
  'Abdominoplasty (Tummy Tuck)',
  'Abdominal Surgery',
  'Abdominal Wall Laxity',
  'Abscess Incision & Drainage',
  'Abnormal ECG (Electrocardiographic Abnormalities)',
  'Abnormal Uterine Bleeding',
  'Acid Reflux & Heartburn',
  'Access Infection Management',
  'Access Site Monitoring & Revision',
  'ACL Injuries',
  'ACL Reconstruction',
  'Acne & Acne Scarring',
  'Acne Treatment Programs',
  'Acute Abdominal Pain',
  'Acute Exacerbation of COPD / Asthma',
  'Acute Hemodialysis (ICU / ER Dialysis)',
  'Acute Kidney Injury (AKI)',
  'Acute Kidney Injury (AKI)',
  'Acute Otitis Media (AOM)',
  'Acute Post-Operative Pain',
  'Acute Respiratory Distress Syndrome (ARDS)',
  'Acute Respiratory Failure',
  'Acute Stroke Complications (Neurocritical Care)',
  'Acute Tubular Necrosis (ATN)',
  'Adenoid Hypertrophy',
  'Adenoidectomy',
  'Adrenal & Pituitary Hormone Replacement',
  "Adrenal Disorders (Cushing's Syndrome & Addison's Disease)",
  'Advanced & Metabolic Procedures',
  'AICD (Automated Implantable Cardioverter-Defibrillator) Implantation',
  'Bad Breath (Halitosis)',
  'Balloon Sinuplasty',
  'Basic Dermatology Management (Primary Care)',
  'Basic Mental Health Screening & Counseling',
  'Basic Pediatric Care & Growth Monitoring',
  'Bell’s Palsy',
  'Benign Prostatic Hyperplasia (BPH / Enlarged Prostate)',
  'Biliary Atresia',
  'Biliary Tract Surgery',
  'Bladder Cancer',
  'Bladder Stones',
  'Blepharoplasty',
  'Bloating & Abdominal Gas',
  'Blood group & compatibility needs',
  'Body Contouring After Weight Loss',
  'Botulinum Toxin Injections (BOTOX)',
  'Bowel Surgery for Obstruction',
  'Brain Abscess',
  'Brain Tumors',
  'Breast Asymmetry',
  'Breast Augmentation',
  'Breast Cancer',
  'Breast Lift (Mastopexy)',
  'Breast Lumps & Breast Cancer',
  'Breast Reduction',
  'Breast Surgery / Lump Removal',
  'Bronchiectasis',
  'Cancer Diagnosis(Histopathology)',
  'Cancer Pain Syndromes',
  'Cancer - Related Anemia',
  'Capsule Endoscopy',
  'Cardiac & Metabolic Risk Management',
  'Cardiac & Vascular Nutrition Care',
  'Cardiac Diet Counseling',
  'Cardiac Monitoring & ECG Interpretation',
  'Cardiogenic Shock',
  'Cardiomyopathy',
  'Carotid Angioplasty and Stenting(CAS)',
  'Carotid Artery Disease',
  'Carotid Endarterectomy',
  'Carpal Tunnel Surgery',
  'Cataract',
  'Cataract Surgery(Phacoemulsification)',
  'Catheter - Directed Thrombolysis',
  'Cauterization for Epistaxis',
  'Celiac Disease',
  'Central Venous and Arterial Line Placement',
  'Cerebrospinal Fluid Leak',
  'Cervical and Lumbar Radiculopathy',
  'Cervical Cancer',
  'Cervical Disc Herniation',
  'Cervical Dysplasia / Abnormal Pap Smear',
  'Cervical Spondylosis',
  'Cesarean Section(C - Section)',
  'Chemical Peels',
  'Chest Pain / Acute Coronary Syndrome Evaluation',
  'Chiari Malformation',

  // D
  'Day-Care Pediatric Surgery Services',
  'Deep Cleaning (Root Planing)',
  'Deep Vein Thrombosis (DVT) i',
  'Defibrillation / Cardioversion',
  'Degenerative Spine Disease',
  'Dementia and Alzheimer’s Disease',
  'Dental Abscess / Infection',
  'Dental Bridges',
  'Dental Caries (Tooth Decay)',
  'Dental Crowns',
  'Dental Fillings (Restorations)',
  'Dental Implants',
  'Dental Trauma',
  'Dentures',
  'Dermal Fillers',
  'Developmental Delays Children',
  'Deviated Nasal Septum (DNS)',
  'Dexa Scan',
  'Diabetes Management',
  'Diabetes Meal Planning & Education',
  'Diabetes monitoring (HbA1c)',
  'Diabetes Perioperative Management',
  'Diabetic Complications (Risk Management)',
  'Diabetic Emergencies (DKA / Severe Hypoglycemia)',
  'Diabetic Eye Screening Programs',
  'Diabetic Foot and Vascular Complications',
  'Diabetic Ketoacidosis (DKA) Requiring ICU',
  'Diabetic Kidney Disease (Diabetic Nephropathy)',
  'Diabetic Retinopathy',
  'Diagnostic & Operative Laparoscopy',

  // E
  'Ectopic Pregnancy',
  'Eczema (Atopic Dermatitis)',
  'Edema (Fluid Retention)',
  'EEG (Electroencephalogram)',
  'Electrolyte & Hormonal Imbalance Evaluation',
  'Electrolyte & Metabolic Disorder Management',
  'Electrolyte Imbalances',
  'Electrolyte Imbalances Affecting the Kidneys',
  'Emergency GI Surgeries',
  'Emergency Imaging Coordination (CT / MRI)',
  'Emergency Obstetric & Gynecologic Procedures',
  'EMG / Nerve Conduction Studies',
  'End-Stage Kidney Disease (ESKD)',
  'Endocrine & Hormonal Disorders',
  'Endocrine Gland Tumors',
  'Endocrine System Surgery',
  'Endometriosis',
  'Endometriosis Surgery (Laparoscopy)',
  'Endoscopic & Minimally Invasive Procedures',
  'Endoscopic Sinus Surgery (Functional Endoscopic Sinus Surgery – FESS)',
  'Endoscopic Spine Surgery',
  'Endoscopic Submucosal Dissection (ESD)',
  'Endoscopic Ultrasound (EUS)',
  'Endoscopic Weight-Loss Procedures',
  'Endoscopy',
  'Endovascular Aneurysm Repair (EVAR / TEVAR)',
  'Endovenous Laser Treatment (EVLT)',
  'Endovenous Radiofrequency Ablation (RFA)',

  // F
  'Facial Asymmetry',
  'Familial Hypercholesterolemia (FH)',
  'Fatty Liver Disease',
  'Febrile Seizures in Children',
  'Fever',
  'Floaters / Retinal Tears',
  'Fluid Resuscitation & Acute AKI Care',
  'Fluoroscopy',
  'Focal Segmental Glomerulosclerosis (FSGS)',
  'Food Allergy Elimination Diets',
  'Foot & Ankle Surgery',
  'Foreign Body in Ear, Nose, or Throat',
  'Foreign Body Ingestion',
  'Foreign Body Removal (Endoscopic Coordination)',
  'Fracture Fixation Surgery',
  'Fracture Reduction & Immobilization',
  'Fracture Risk Assessment (DEXA Coordination)',
  'Fractures / Dislocations',
  'Frozen Shoulder (Adhesive Capsulitis)',
  'Fundoplication (Nissen or Toupet)',
  'Fundus Photography & Retinal Imaging',
  'Fungal Skin Infections',

  // G
  'Gallbladder & Biliary Tract Surgery',
  'Gallbladder Disease Related to Obesity',
  'Gallstones & Biliary Disorders',
  'Gallstones / Gallbladder Disease',
  'Gastrectomy (Partial or Total)',
  'Gastric Bypass Surgery',
  'Gastric Cancer',
  'Gastritis',
  'Gastroenteritis',
  'Gastroesophageal Reflux Disease (GERD)',
  'Gastroesophageal Reflux Disease (GERD)',
  'Gastroesophageal Reflux Disease (GERD)',
  'Gastrointestinal & Digestive Disorders',
  'Gastrointestinal (GI) Bleeding',
  'Gastrointestinal (GI) Bleeding',
  'Gastrointestinal (GI) Bleeding with Hemodynamic Instability',
  'Gastroscopy (Upper Endoscopy)',
  'General Anesthesia',
  'GERD / Dyspepsia',
  'Geriatric Care Planning',
  'Gestational Diabetes',
  'Gestational Diabetes Care Pathway',
  'GI Obstruction',
  'GI Stenting',
  'Gingivitis',
  'Glaucoma',
  'Glaucoma Laser / Surgical Management',
  'Glomerular & Immune Kidney Disease Treatments',
  'Glomerulonephritis (General)',
  'GLP-1 / GIP Therapies',

  // H
  'Head & Neck Cancers',
  'Head & Neck Lump Biopsy / Excision Coordination',
  'Head & Neck Tumors and Infections',
  'Head and Neck Masses',
  'Head and Neck Surgery',
  'Head Injury / Concussion',
  'Health Education & Risk Assessment Programs',
  'Health Screening Packages',
  'Hearing Assessment & Hearing Aid Fitting Coordination',
  'Hearing Loss',
  'Heart Attack Management 24×7',
  'Heart Failure',
  'Heat Exhaustion / Heat Stroke',
  'Hematuria (Blood in Urine)',
  'Hemodialysis',
  'Hepatitis & Chronic Liver Disease',
  'Hernia Repair Surgery',
  'Hernias (Inguinal, Umbilical, Incisional, Femoral)',
  'High Blood Pressure (Hypertension)',
  'High Cholesterol (Hyperlipidemia / Dyslipidemia)',
  'High-Flow Nasal Oxygen (HFNO)',
  'High-Risk Pregnancy (Gestational Diabetes & Hypertension)',
  'High-Risk Pregnancy Management',
  'High-Risk Surgical Anesthesia (Cardiac & Respiratory)',
  'Hip Osteoarthritis',
  'Hip Replacement Surgery',
  'Hirschsprung Disease',
  'Hormonal Disorders Laboratory Testing',
]

const HealthLibraryPage = () => {
    const [search, setSearch] = useState('');
    const [selectedLetter, setSelectedLetter] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const ITEMS_PER_PAGE = 30;

    const filteredTreatments = treatments.filter((treatment) => {
        const matchesSearch = treatment
            .toLowerCase()
            .includes(search.toLowerCase())

        const matchesLetter = selectedLetter
            ? treatment.toUpperCase().startsWith(selectedLetter)
            : true

        return matchesSearch && matchesLetter
    });
    const totalPages = Math.ceil(
        filteredTreatments.length / ITEMS_PER_PAGE
    )

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE

    const currentTreatments = filteredTreatments.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    )

    return (
        <main className="bg-white">

            {/* =====================================================
          HERO
      ====================================================== */}
            <section
            data-hero-section
             className="relative h-[500px] w-full overflow-hidden">
                <img
                    src="/bg-about.png"
                    alt="Health Library"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/45" />

                {/* Hero title */}
                <div className="relative z-10 mx-auto flex h-full max-w-[1200px] items-center px-8 lg:px-10">
                    <h1 className="text-4xl font-bold text-white lg:text-[42px]">
                        Health Library
                    </h1>
                </div>
            </section>


            {/* =====================================================
          SEARCH + TREATMENTS SECTION
      ====================================================== */}
            <section className="relative z-10 mx-auto  w-full px-28">

                {/* Blue search area */}
                <div className="relative overflow-hidden bg-[#16a9d7] px-6 pb-6 pt-6 lg:px-7">

                    {/* Decorative circles */}
                    <div className="absolute -right-10 -top-20 h-44 w-44 rounded-full bg-white/5" />
                    <div className="absolute left-1/3 -bottom-20 h-36 w-36 rounded-full bg-white/5" />

                    <div className="relative z-10">

                        <h2 className="mb-4 text-[18px] font-bold text-white">
                            Treatments &amp; Procedures
                        </h2>

                        {/* Search */}
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="flex h-[45px] w-full"
                        >
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value)
                                        setCurrentPage(1)
                                    }}
                                    placeholder="Type in your search"
                                    className="h-full w-full border-0 bg-white px-4 pr-12 text-[13px] text-gray-700 outline-none placeholder:text-gray-500"
                                />

                                {/* Search icon */}
                                <svg
                                    className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                                    />
                                </svg>
                            </div>

                            <button
                                type="submit"
                                className="w-[135px] bg-[#08a5df] px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#078fc2]"
                            >
                                Search
                            </button>
                        </form>

                    </div>
                </div>
            </section>


            {/* =====================================================
          MAIN CONTENT
      ====================================================== */}
            <section className="mx-auto w-full px-28 lg:px-28">

                {/* Alphabet */}
                <div className="mt-3 flex w-full flex-wrap items-center justify-center gap-y-[10px] gap-x-[8px]">

                    <button
                        onClick={() => {
                            setSelectedLetter('')
                            setCurrentPage(1)
                        }}
                        className={`flex h-[40px] w-[40px] items-center justify-center rounded-[6px] border bg-white font-['Lato'] text-[14px] font-normal leading-[1.2] transition-colors ${selectedLetter === ''
                            ? 'border-[#aaa] text-[#292929]'
                            : 'border-[#ddd] text-[#686868] hover:text-[#292929]'
                            }`}
                    >
                        All
                    </button>

                    {alphabet.map((letter) => (
                        <button
                            key={letter}
                            onClick={() => {
                                setSelectedLetter(
                                    selectedLetter === letter ? '' : letter
                                )
                                setCurrentPage(1)
                            }}
                            className={`flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[6px] border bg-white font-['Lato'] text-[14px] font-normal leading-[1.2] transition-colors ${selectedLetter === letter
                                    ? 'border-[#aaa] text-[#292929]'
                                    : 'border-[#ddd] text-[#686868] hover:text-[#292929]'
                                }`}
                        >
                            {letter}
                        </button>
                    ))}
                </div>


                {/* Results count */}
                <div className="mt-5 flex items-center gap-2 text-[12px] text-gray-500">
                    <span>Showing</span>

                    <strong className="font-bold text-gray-800">
                        {filteredTreatments.length === 0
                            ? 0
                            : `${startIndex + 1}-${Math.min(
                                startIndex + ITEMS_PER_PAGE,
                                filteredTreatments.length
                            )}`}
                    </strong>

                    <span>of</span>

                    <strong className="font-bold text-gray-800">
                        {filteredTreatments.length}
                    </strong>

                    <span>Treatments &amp; Procedures</span>
                </div>


                {/* =====================================================
            TREATMENTS GRID
        ====================================================== */}
                <div className="mt-3 bg-[#f5fbfd] px-6 py-6 lg:px-7 lg:py-7">

                    {currentTreatments.length > 0 ? (

                        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">

                            {/* Selected filter / All label becomes first grid item */}
                            <div className="min-h-[42px] py-[7px] text-[16px] font-bold leading-[1.45] text-[#333]">
                                {selectedLetter || 'All'}
                            </div>

                            {/* Treatments */}
                            {currentTreatments.map((treatment, index) => (
                                <div
                                    key={`treatment-${index}`}
                                    className="flex min-h-[42px] items-start gap-3 py-[7px] text-[16px] leading-[1.45] text-[#333]"
                                >
                                    <span className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#686868]" />

                                    <span>{treatment}</span>
                                </div>
                            ))}

                        </div>

                    ) : (

                        <div className="py-10 text-center text-sm text-gray-500">
                            No treatments found.
                        </div>

                    )}

                </div>

                {/* =====================================================
                    PAGINATION
                ====================================================== */}

                <div className="flex items-center justify-center gap-5 py-9">

                    {/* Previous */}
                    <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() =>
                            setCurrentPage((page) => Math.max(page - 1, 1))
                        }
                        className={`flex items-center gap-2 text-[12px] ${currentPage === 1
                            ? 'text-gray-300'
                            : 'text-gray-500'
                            }`}
                    >
                        <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full border border-[#7dd3f5] text-[#13a9df]">
                            ‹
                        </span>

                        <span>Previous</span>
                    </button>

                    {/* Page numbers */}
                    <div className="flex items-center gap-5 text-[12px]">

                        {Array.from(
                            { length: Math.min(totalPages, 3) },
                            (_, index) => index + 1
                        ).map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={
                                    currentPage === page
                                        ? 'flex h-[28px] w-[28px] items-center justify-center rounded-[3px] border border-[#13a9df] text-[#13a9df]'
                                        : 'text-gray-700'
                                }
                            >
                                {page}
                            </button>
                        ))}

                        {totalPages > 4 && (
                            <>
                                <span className="text-gray-500">...</span>

                                <button
                                    onClick={() => setCurrentPage(totalPages)}
                                    className="text-gray-700"
                                >
                                    {totalPages}
                                </button>
                            </>
                        )}

                    </div>


                    {/* Next */}
                    <button
                        type="button"
                        disabled={currentPage === totalPages}
                        onClick={() =>
                            setCurrentPage((page) =>
                                Math.min(page + 1, totalPages)
                            )
                        }
                        className={`flex items-center gap-2 text-[12px] ${currentPage === totalPages
                            ? 'text-gray-300'
                            : 'text-gray-700'
                            }`}
                    >
                        <span>Next</span>

                        <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full border border-[#7dd3f5] text-[#13a9df]">
                            ›
                        </span>
                    </button>

                </div>

            </section>

        </main>
    )
}

export default HealthLibraryPage