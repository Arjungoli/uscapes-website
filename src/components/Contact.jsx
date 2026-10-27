import React, { useState } from 'react'

/**
 * Contact section with form and footer
 * Minimal design with email CTA and social links
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic would go here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <>
      <section
        id="contact"
        className="section-padding bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="container-max">
          <div className="max-w-2xl mx-auto">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    First name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                             focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                             transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Last name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                             focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                             transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                           transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                           transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message<span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
                           transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gray-900 text-white rounded-lg 
                         text-lg font-medium hover:bg-gray-800 transition-all duration-300 
                         hover:shadow-lg active:scale-98"
              >
                Send Your Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-xl font-semibold text-gray-900 mb-4">
                USCAPES
              </div>
              <div className="flex flex-col space-y-2 text-sm text-gray-600">
                <a href="#hero" className="hover:text-gray-900 transition-colors">
                  Home
                </a>
                <a href="#features" className="hover:text-gray-900 transition-colors">
                  Features
                </a>
                <a href="#/our-story" className="hover:text-gray-900 transition-colors">
                  Our Story
                </a>
                <a href="#/band-performances" className="hover:text-gray-900 transition-colors">
                  Band Performance & Events
                </a>
                <a href="#contact" className="hover:text-gray-900 transition-colors">
                  Contact
                </a>
              </div>
            </div>
            <div>
              <div className="text-xl font-semibold text-gray-900 mb-4">
                Contact Us
              </div>
              <div className="flex flex-col space-y-4 text-sm text-gray-600">
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Arjun Goli</p>
                  <p><a href="https://www.linkedin.com/in/arjun-goli/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">LinkedIn</a></p>
                  <p><a href="mailto:goli.arjun@gmail.com" className="hover:text-gray-900 transition-colors">goli.arjun@gmail.com</a></p>
                </div>
                <div className="mt-4">
                  <p className="font-semibold text-gray-900 mb-1">Company Socials</p>
                  <p><a href="https://www.linkedin.com/company/110236924/admin/dashboard/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">LinkedIn</a></p>
                  <p><a href="https://www.instagram.com/uscapes.co/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">Instagram</a></p>
                </div>
              </div>
            </div>
            <div>
              <div className="text-xl font-semibold text-gray-900 mb-4">
                Quick Links
              </div>
              <div className="flex flex-col space-y-2 text-sm text-gray-600">
                <a href="#hero" className="hover:text-gray-900 transition-colors">
                  Home
                </a>
                <a href="#features" className="hover:text-gray-900 transition-colors">
                  Features
                </a>
                <a href="#/our-story" className="hover:text-gray-900 transition-colors">
                  Our Story
                </a>
                <a href="#/band-performances" className="hover:text-gray-900 transition-colors">
                  Band Performance & Events
                </a>
                <a href="#contact" className="hover:text-gray-900 transition-colors">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Contact

