import { useEffect, useState } from 'react'
import PI from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import { doctorProfiles } from '../../data/DoctorsDetail';


const PhoneInput = (PI as any).default || PI


// const DEPARTMENTS = [
//     { name: 'Anesthesia' },
//     { name: 'Bariatric Surgery and Weight loss Surgery' },
//     { name: 'Cardiology' },
//     { name: 'Critical Care and I.C.U' },
//     { name: 'Dietetics and Nutrition' },
//     { name: 'Dermatology' },
//     { name: 'Dental' },
//     { name: 'ENT' },
//     { name: 'Endocrinology' },
//     { name: 'Emergency Medicine' },
//     { name: 'Family Medicine' },
//     { name: 'Gastrointestinal Surgery' },
//     { name: 'General & Laparoscopic Surgery' },
//     { name: 'Gastroenterology' },
//     { name: 'Hematology' },
//     { name: 'Internal Medicine' },
//     { name: 'Medical Oncology' },
//     { name: 'Nephrology' },
//     { name: 'Neurology' },
//     { name: 'Neuro Surgery' },
//     { name: 'Obstetrics and Gynecology' },
//     { name: 'Orthopedics and Sports Medicine' },
//     { name: 'Ophthalmology' },
//     { name: 'Pediatric Surgery' },
//     { name: 'Pulmonology' },
//     { name: 'Psychiatry' },
//     { name: 'Plastic Surgery' },
//     { name: 'Physiotherapy' },
//     { name: 'Pathology' },
//     { name: 'Pediatrics and Neonatology' },
//     { name: 'Radiology' },
//     { name: 'Urology' },
//     { name: 'Vascular Surgery' },
// ];

// const DOCTORS = [
//     {
//         name: 'Dr. Rohit Kumar',
//         department: 'General & Laparoscopic Surgery',
//         specialties:
//             'Specialist General, Laparoscopic & Bariatric Surgeon',
//         languages: 'English, Hindi, Russian',
//     },
//     {
//         name: 'Dr. Anwar Kamel Oraby',
//         department: 'General & Laparoscopic Surgery',
//         specialties: 'Consultant General Surgeon',
//         languages: 'English, Arabic',
//     },
//     {
//         name: 'Dr. Adeel Kumar',
//         department: 'Cardiology',
//         specialties: 'Conditions / Specialties',
//         languages: 'Languages Spoken',
//     },
//     {
//         name: 'Dr. Asheer Preet',
//         department: 'Orthopedics and Sports Medicine',
//         specialties: 'Conditions / Specialties',
//         languages: 'Languages Spoken',
//     },
//     {
//         name: 'Dr. Rahul Chaudhary',
//         department: 'Neurology',
//         specialties: 'Conditions / Specialties',
//         languages: 'Languages Spoken',
//     },
//     {
//         name: 'Dr. Deepak Goyal',
//         department: 'Internal Medicine',
//         specialties: 'Conditions / Specialties',
//         languages: 'Languages Spoken',
//     },
// ]

const DEPARTMENTS = Array.from(
    new Set(
        doctorProfiles.flatMap((doctor) => doctor.tags)
    )
).map((name) => ({
    name,
}))

interface BookAppointmentModalProps {
    isOpen: boolean
    onClose: () => void
    initialDoctorName?: string
    initialDepartment?: string
}

const BookAppointmentModal = ({
    isOpen,
    onClose,
    initialDoctorName,
    initialDepartment,
}: BookAppointmentModalProps) => {

    const [phone, setPhone] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('');

    const [selectedDoctor, setSelectedDoctor] = useState('');

    const filteredDoctors = selectedDepartment
        ? doctorProfiles.filter((doctor) =>
            doctor.tags.includes(selectedDepartment)
        )
        : []

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'

            const matchedDoctor = initialDoctorName
                ? doctorProfiles.find(
                    (doctor) => doctor.name === initialDoctorName
                )
                : undefined

            if (matchedDoctor) {
                const department =
                    initialDepartment &&
                        matchedDoctor.tags.includes(initialDepartment)
                        ? initialDepartment
                        : matchedDoctor.tags[0]

                setSelectedDepartment(department)
                setSelectedDoctor(matchedDoctor.name)
            } else if (initialDepartment) {
                setSelectedDepartment(initialDepartment)
                setSelectedDoctor('')
            } else {
                setSelectedDepartment('')
                setSelectedDoctor('')
            }
        } else {
            document.body.style.overflow = ''
        }

        return () => {
            document.body.style.overflow = ''
        }
    }, [isOpen, initialDoctorName, initialDepartment])

    if (!isOpen) return null


    return (
        <div
            className="appointment-modal-overlay fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4 py-6"
            onClick={onClose}
        >
            <div
                className="appointment-modal-slide relative w-full max-w-[1140px] max-h-[92vh] overflow-y-auto rounded-lg bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Book an Appointment
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close appointment form"
                        className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-500 text-3xl leading-none text-white transition hover:bg-sky-600"
                    >
                        x
                    </button>
                </div>

                {/* Form */}
                <form className="px-6 pb-8 md:px-8">
                    <div className="bg-[#e8f7fc] p-6 md:p-8">

                        {/* Row 1 */}
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                            {/* Department */}
                            <div>
                                <label
                                    htmlFor="department"
                                    className="mb-2 block text-base text-[#3f6075]"
                                >
                                    Department
                                </label>

                                <select
                                    id="department"
                                    name="department"
                                    value={selectedDepartment}
                                    onChange={(e) => {
                                        setSelectedDepartment(e.target.value)

                                        // Reset doctor when department changes
                                        setSelectedDoctor('')
                                    }}
                                    className="h-14 w-full rounded-md border-0 bg-white px-4 text-base text-gray-900 outline-none focus:ring-2 focus:ring-sky-400"
                                >
                                    <option value="">
                                        Select Department
                                    </option>

                                    {DEPARTMENTS.map((department) => (
                                        <option
                                            key={department.name}
                                            value={department.name}
                                        >
                                            {department.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Doctor */}
                            <div>
                                <label
                                    htmlFor="doctor"
                                    className="mb-2 block text-base text-[#3f6075]"
                                >
                                    Doctor
                                </label>

                                <select
                                    id="doctor"
                                    name="doctor"
                                    value={selectedDoctor}
                                    onChange={(e) => setSelectedDoctor(e.target.value)}
                                    // disabled={!selectedDepartment}
                                    className="h-14 w-full rounded-md border-0 bg-white px-4 text-base text-gray-900 outline-none focus:ring-2 focus:ring-sky-400 "
                                >
                                    <option value="">
                                        Select Doctor
                                    </option>

                                    {filteredDoctors.map((doctor) => (
                                        <option
                                            key={doctor.name}
                                            value={doctor.name}
                                        >
                                            {doctor.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Row 2 - Name */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-base text-[#3f6075]"
                                >
                                    Name
                                </label>

                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Your Name"
                                    className="h-14 w-full rounded-md border-0 bg-white px-4 text-base text-gray-900 placeholder:text-[#a5aec0] outline-none focus:ring-2 focus:ring-sky-400"
                                />
                            </div>

                            {/* Mobile */}
                            {/* Mobile */}
                            <div>
                                <label
                                    htmlFor="mobile"
                                    className="mb-2 block text-base text-[#3f6075]"
                                >
                                    Mobile Number
                                </label>

                                <PhoneInput
                                    country="ae"
                                    value={phone}
                                    onChange={(value) => setPhone(value)}
                                    enableSearch
                                    preferredCountries={['ae', 'pk', 'in', 'gb', 'us']}
                                    placeholder="Enter Your Number"
                                    inputProps={{
                                        name: 'mobile',
                                        required: true,
                                    }}
                                    containerClass="!w-full"
                                    inputClass="!h-14 !w-full !rounded-md !border-0 !bg-white !pl-[52px] !text-base !text-gray-900"
                                    buttonClass="!rounded-l-md !border-0 !bg-white"
                                    dropdownClass="!z-[10000]"
                                />
                            </div>
                        </div>

                        {/* Row 3 */}
                        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-base text-[#3f6075]"
                                >
                                    Email
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Your Email"
                                    className="h-14 w-full rounded-md border-0 bg-white px-4 text-base text-gray-900 placeholder:text-[#a5aec0] outline-none focus:ring-2 focus:ring-sky-400"
                                />
                            </div>

                            {/* Gender */}
                            <div>
                                <label className="mb-2 block text-base text-[#3f6075]">
                                    Gender
                                </label>

                                <div className="flex h-14 items-center gap-7 rounded-md bg-white px-4">
                                    <label className="flex cursor-pointer items-center gap-2 text-base text-gray-700">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="male"
                                            defaultChecked
                                            className="h-4 w-4 accent-sky-500"
                                        />
                                        Male
                                    </label>

                                    <label className="flex cursor-pointer items-center gap-2 text-base text-gray-700">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="female"
                                            className="h-4 w-4 accent-sky-500"
                                        />
                                        Female
                                    </label>
                                </div>
                            </div>

                            {/* Date & Time */}
                            <div>
                                <label
                                    htmlFor="appointmentDate"
                                    className="mb-2 block text-base text-[#3f6075]"
                                >
                                    Date and Time
                                </label>

                                <input
                                    id="appointmentDate"
                                    name="appointmentDate"
                                    type="datetime-local"
                                    className="h-14 w-full rounded-md border-0 bg-white px-4 text-base text-gray-700 outline-none focus:ring-2 focus:ring-sky-400"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Bottom section */}
                    <div className="mt-8 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

                        {/* reCAPTCHA placeholder */}
                        <div className="flex h-[82px] w-[325px] items-center justify-between rounded-sm border border-gray-300 bg-white px-4 shadow-sm">
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    className="h-7 w-7 border border-gray-500"
                                />

                                <span className="text-sm text-gray-700">
                                    I'm not a robot
                                </span>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="text-3xl">↻</div>
                                <span className="text-[10px] text-gray-500">
                                    reCAPTCHA
                                </span>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="h-[53px] w-full rounded-md bg-sky-500 px-12 text-base font-semibold text-white transition hover:bg-sky-600 md:w-[162px]"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default BookAppointmentModal