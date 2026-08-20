import type { BlogPreview, PartnerLogo } from '../../types/home';
import { useState } from 'react';
const HealthLibraryPreview = () => {

  const [openFaq, setOpenFaq] = useState()

  const blogPreviews: BlogPreview[] = [
    {
      id: 1,
      title: 'When Back Pain Means More Than a Muscle Strain',
      image: '/blog-1.jpg',
      href: 'https://www.imh.ae/the-hidden-link-between-osteoporosis-and-fractures-why-prevention-matters-more-than-treatment/',
    },
    {
      id: 2,
      title: 'How to Recover Faster After Sports Injuries with Minimally Invasive Orthopedic Surgery',
      image: '/blog-2.jpg',
      href: 'https://www.imh.ae/how-to-recover-faster-from-sports-injuries-with-minimally-invasive-orthopedic-surgery/',
    },
    {
      id: 3,
      title: 'The Hidden Link Between Osteoporosis and Fractures Why Prevention Matters More Than Treatment',
      image: '/blog-3.jpg',
      href: 'https://www.imh.ae/when-back-pain-means-more-than-a-muscle-strain/',
    },
  ];

  const faqItems = [
    {
      id: 1,
      question: 'What specialties and services does IMH offer?',
      answer:
        "IMH is a tertiary multi-specialty hospital offering comprehensive services in women's and children's health, cardiology, orthopedics, surgery, gastroenterology, urology, ENT, ophthalmology, neurology, nephrology, endocrinology, pulmonology, and more. We also provide 24/7 emergency care, advanced diagnostics, and chronic disease management.",
    },
    {
      id: 2,
      question: 'Is IMH open 24/7?',
      answer:
        'Yes. IMH provides 24/7 emergency care and support for patients who require urgent medical attention.',
    },
    {
      id: 3,
      question: 'Is IMH accredited for quality and safety?',
      answer:
        'IMH follows established healthcare quality and safety standards and is committed to maintaining high standards of patient care and clinical excellence.',
    },
    {
      id: 4,
      question: 'How can I pay for treatment at IMH?',
      answer:
        'Patients can use the available payment options provided by the hospital. For specific payment and insurance-related information, please contact the hospital directly.',
    },
    {
      id: 5,
      question: 'Where is IMH located, and is parking available?',
      answer:
        'IMH is located in Dubai, UAE. Parking facilities are available for patients and visitors.',
    },
  ];

  const partnerLogos: PartnerLogo[] = [
    { id: 1, name: 'e-FMC', logo: '/media/aafiya.png' },
    { id: 2, name: 'Bareen International Hospital', logo: '/media/adnic-insurance.png' },
    { id: 3, name: 'medNet', logo: '/media/al-madallah.jpg' },
    { id: 4, name: 'ADNIC', logo: '/media/albuhaira.jpg' },
    { id: 5, name: 'Life Line', logo: '/media/aspire.png' },
    { id: 6, name: 'ASP', logo: '/media/axa-1.png' },
    { id: 7, name: 'daman-logo', logo: '/media/daman-logo.png' },
    { id: 8, name: 'e-care', logo: '/media/e-care.png' },
    { id: 9, name: 'fmc', logo: '/media/fmc.png' },
    { id: 10, name: 'inayah-tpa', logo: '/media/inayah-tpa.png' },
    { id: 11, name: 'lifeline', logo: '/media/life-line.png' },
    { id: 12, name: 'mednet', logo: '/media/mednet.jpg' },

  ]

  return (
    <section className="mx-auto max-w-8xl px-18 my-28 lg:px-16">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogPreviews.map((blog) => (
          <a
            key={blog.id}
            href={blog.href}
            className="group relative h-64 overflow-hidden rounded-lg"
          >
            {/* Background image */}
            <img
              src={blog.image}
              alt={blog.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Dark gradient overlay for text readability */}
            {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" /> */}
            <div className="absolute bottom-0 left-0 h-[45%] w-full bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-all duration-700 ease-in-out group-hover:h-[75%]" />

            {/* Title */}
            <div className="absolute bottom-0 left-0 w-full p-5">
              <h3 className="text-base font-semibold leading-snug text-white">
                {blog.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
      {/* FAQ Section */}
      {/* FAQ */}
      <section className="mt-20 bg-white px-8 pb-12">
        {/* FAQ heading */}
        <div className="mb-9 text-center">
          <h2 className="text-[40px] font-semibold leading-none text-gray-900">
            FAQ
          </h2>

          <div className="mt-6">
            <p className="text-[18px] leading-[1.1] text-[#686868]">
              Frequently Asked Questions
            </p>
          </div>
        </div>

        {/* FAQ container */}
        <div className="mx-auto w-full max-w-[1000px] border-2 rounded-md border-[#343434] px-[52px] py-[35px]">
          <div>
            {faqItems.map((faq, index) => {
              const isOpen = openFaq === index

              return (
                <div
                  key={faq.id}
                  className={
                    index !== faqItems.length - 1
                      ? 'border-b border-[#1a1a1a]'
                      : ''
                  }
                >
                  {/* Question */}
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className=" cursor-pointer flex min-h-[58px] w-full items-center justify-between gap-6 py-[15px] text-left"
                  >
                    <span className="text-[16px] font-semibold leading-[1.1] text-[#111111]">
                      {faq.id}. {faq.question}
                    </span>

                    {/* + / - */}
                    <span className="relative cursor-pointer flex h-[22px] w-[22px] shrink-0 items-center justify-center">
                      {/* Horizontal line */}
                      <span className="absolute h-[2px] w-[14px] bg-[#686868]" />

                      {/* Vertical line */}
                      <span
                        className={`absolute h-[14px] w-[2px] bg-[#1a1a1a] transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-90' : 'rotate-0'
                          }`}
                      />
                    </span>
                  </button>

                  {/* Answer */}
                  {/* Answer */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-3">
                        <p className="text-[16px] leading-[1.5] text-[#686868]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 px-6 py-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-6 border rounded-md border-gray-800">
          {partnerLogos.map((partner) => (
            <img
              key={partner.id}
              src={partner.logo}
              alt={partner.name}
              className="h-20 w-auto object-contain   lg:h-12"
            />
          ))}
        </div>
      </section>
    </section>
  )
}

export default HealthLibraryPreview