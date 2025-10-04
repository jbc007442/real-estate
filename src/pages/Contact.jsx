import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    budget: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
  }

  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 ">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-emerald-400 to-teal-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block">
              <h1 className="text-5xl md:text-7xl font-light text-black mb-4 tracking-wide">
                Connect with
                <span className="block bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent font-bold">
                  Excellence
                </span>
              </h1>
            </div>
            <p className="text-xl text-black max-w-2xl mx-auto leading-relaxed">
              Experience personalized luxury real estate service tailored to your distinguished taste
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <div className="bg-gray-300/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              <div className="mb-8">
                <h2 className="text-3xl font-light text-gray-800 mb-2">Begin Your Journey</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-yellow-500"></div>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-black mb-2 transition-colors group-focus-within:text-amber-400">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/20 text-black px-4 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all placeholder-gray-400"
                      placeholder="Your distinguished name"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-black mb-2 transition-colors group-focus-within:text-amber-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/20 text-black px-4 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all placeholder-gray-400"
                      placeholder="your.email@domain.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-black mb-2 transition-colors group-focus-within:text-amber-400">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/20 text-black px-4 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all placeholder-gray-400"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-black mb-2 transition-colors group-focus-within:text-amber-400">
                      Property Interest
                    </label>
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/20 text-black px-4 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                    >
                      <option value="" className="bg-gray-800">Select property type</option>
                      <option value="penthouse" className="bg-gray-800">Luxury Penthouse</option>
                      <option value="villa" className="bg-gray-800">Private Villa</option>
                      <option value="mansion" className="bg-gray-800">Estate Mansion</option>
                      <option value="commercial" className="bg-gray-800">Commercial Property</option>
                      <option value="investment" className="bg-gray-800">Investment Portfolio</option>
                    </select>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-black mb-2 transition-colors group-focus-within:text-amber-400">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/20 text-black px-4 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                  >
                    <option value="" className="bg-gray-800">Select budget range</option>
                    <option value="5-10cr" className="bg-gray-800">₹5 - 10 Crores</option>
                    <option value="10-25cr" className="bg-gray-800">₹10 - 25 Crores</option>
                    <option value="25-50cr" className="bg-gray-800">₹25 - 50 Crores</option>
                    <option value="50cr+" className="bg-gray-800">₹50+ Crores</option>
                  </select>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-black mb-2 transition-colors group-focus-within:text-amber-400">
                    Your Vision
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    className="w-full bg-white/5 border border-white/20 text-black px-4 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all placeholder-gray-400 resize-none"
                    placeholder="Describe your dream property and lifestyle aspirations..."
                  ></textarea>
                </div>

                <div
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black font-semibold px-8 py-4 rounded-xl hover:from-amber-400 hover:via-yellow-400 hover:to-amber-500 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-amber-500/25 cursor-pointer text-center"
                >
                  Schedule Private Consultation
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Main Office Card */}
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-light text-black">Flagship Office</h3>
                </div>
                <div className="space-y-3 text-black">
                  <p className="text-lg text-amber-400 font-medium">DreamHomes Luxury Estate</p>
                  <p>Tower A, Level 42</p>
                  <p>DLF Cyber City, Sector 25</p>
                  <p>Gurugram, Haryana 122002</p>
                </div>
              </div>

              {/* Contact Details */}
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                <h3 className="text-2xl font-light text-black mb-6">Connect Directly</h3>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Premium Concierge</p>
                      <p className="text-black">concierge@dreamhomes.luxury</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Private Line</p>
                      <p className="text-black">+91 11 4567 8900</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Consultation Hours</p>
                      <p className="text-black">Mon - Sat, 10:00 AM - 8:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Services */}
              <div className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 shadow-2xl">
                <h4 className="text-lg font-medium text-amber-400 mb-3">Exclusive Services</h4>
                <ul className="text-black space-y-2 text-sm">
                  <li>• Private property viewings</li>
                  <li>• Investment portfolio consultation</li>
                  <li>• International property sourcing</li>
                  <li>• Legal & financial advisory</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact