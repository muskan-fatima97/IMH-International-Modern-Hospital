const quickLinks = [
  { label: 'About IMH', href: '/about-us' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Videos', href: '/videos' },
  { label: 'Careers', href: '/careers' },
]

const legalLinks = [
  { label: 'Patient Rights and Responsibilities', href: '/patient-rights' },
  { label: 'International Patient Care', href: '/international-patient-care' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms and Conditions', href: '/terms-and-conditions' },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/imhdubai/', icon: '/svg/Instagram.svg' },
  { label: 'Facebook', href: 'https://www.facebook.com/imhdubai', icon: '/svg/facebook.svg' },
  { label: 'Youtube', href: 'https://www.youtube.com/channel/UCv5UFZFpwa0uGm9lsSxLxPQ', icon: '/svg/youtube.svg' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/international-modern-hospital/', icon: '/svg/Linkedin.svg' },

]

const accreditationLogos = [
  { name: 'Accreditation', src: '/top-google-pic-2.png' },
  { name: 'DXH', src: '/f2.png' },
  { name: 'Dubai Police', src: '/f3.png' },
  { name: 'Tabby', src: '/f5.png' },
]

function Footer() {
  return (
    <footer className="px-18 py-4">
      {/* Main dark section */}
      <div className="bg-[#58595b] px-6 py-8 lg:px-16 container rounded-md ">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-300 hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Legal</h3>
            <ul className="flex flex-col gap-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-300 hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Working Hours</h3>
            <div className="flex flex-col gap-1 text-sm text-gray-300">
              <p>Out-patient Department</p>
              <p>Monday to Saturday | 8 AM to 9 PM</p>
              <p>Sunday | 10 AM to 6 PM</p>
              <p>Emergency Department &amp; Pharmacy | 24x7</p>
            </div>
          </div>

          {/* Connect with us */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Connect with us!</h3>
            <div className="flex gap-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center  text-white hover:bg-white hover:text-gray-700"
                >
                  <img src={social.icon} alt={social.label} className="h-8 w-8" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Accreditation logos strip */}
      <div className="flex flex-wrap items-center justify-center gap-8 px-6 py-10">
        {accreditationLogos.map((logo) => (
          <img key={logo.name} src={logo.src} alt={logo.name} className="h-10 w-auto object-contain" />
        ))}
      </div>

      {/* Copyright */}
      <div className="pb-20 text-center text-sm text-gray-500">
        ©2026 IMH. All Rights Reserved. Ministry of Health License No: YP7TYZVC-090326
      </div>
    </footer>
  )
}

export default Footer