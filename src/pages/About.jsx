import React from 'react'
import { Award, Users, Building, TrendingUp, Shield, Heart, Star, CheckCircle, Globe, Phone, Mail, MapPin } from 'lucide-react'

const stats = [
  { icon: Building, number: '500+', label: 'Properties Sold', description: 'Successfully closed deals' },
  { icon: Users, number: '1000+', label: 'Happy Clients', description: 'Satisfied customers' },
  { icon: Award, number: '15+', label: 'Years Experience', description: 'Industry expertise' },
  { icon: TrendingUp, number: '₹500Cr+', label: 'Transaction Value', description: 'Total property value' }
]

const values = [
  {
    icon: Shield,
    title: 'Trust & Transparency',
    description: 'We believe in complete transparency in all our dealings, ensuring our clients make informed decisions with confidence.'
  },
  {
    icon: Star,
    title: 'Excellence',
    description: 'We strive for excellence in every aspect of our service, from property selection to after-sales support.'
  },
  {
    icon: Heart,
    title: 'Client-Centric',
    description: 'Our clients are at the heart of everything we do. We tailor our services to meet individual needs and preferences.'
  },
  {
    icon: Globe,
    title: 'Market Leadership',
    description: 'We maintain our position as market leaders through innovation, expertise, and deep understanding of luxury real estate.'
  }
]

const team = [
  {
    name: 'Rajesh Malhotra',
    position: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    experience: '20+ Years',
    specialty: 'Luxury Residential',
    description: 'Visionary leader with extensive experience in luxury real estate development and investment.'
  },
  {
    name: 'Priya Sharma',
    position: 'Head of Sales',
    image: 'https://images.unsplash.com/photo-1494790108755-2616c2c47c02?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    experience: '15+ Years',
    specialty: 'Commercial Properties',
    description: 'Expert in commercial real estate with a track record of closing high-value transactions.'
  },
  {
    name: 'Amit Gupta',
    position: 'Investment Advisor',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    experience: '12+ Years',
    specialty: 'Investment Properties',
    description: 'Strategic investment advisor helping clients build profitable real estate portfolios.'
  }
]

const achievements = [
  'Top Real Estate Firm - Mumbai 2023',
  'Excellence in Luxury Properties Award',
  'Best Customer Service Recognition',
  'Sustainable Development Partner',
  'Industry Innovation Award Winner'
]

const LuxuryAboutPage = () => {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-24 px-4 overflow-hidden">
        <div className='absolute inset-0 bg-[url("data:image/svg+xml,%3Csvg%20width=%2760%27%20height=%2760%27%20viewBox=%270%200%2060%2060%27%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.05%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%224%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")] opacity-20'></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
            About DreamHomes
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Redefining luxury real estate with unparalleled expertise, integrity, and personalized service across India's most prestigious locations
          </p>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Crafting Dreams Into
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                    Reality
                  </span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-6">
                  At DreamHomes, we don't just sell properties – we curate lifestyles. With over 15 years of excellence in luxury real estate, we have established ourselves as the premier destination for discerning clients seeking extraordinary properties.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Our journey began with a simple yet powerful vision: to transform the way people experience luxury real estate. Today, we stand as trusted advisors to India's most successful individuals, helping them discover properties that reflect their success and aspirations.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  From waterfront penthouses in Mumbai to heritage mansions in Delhi, from tech park offices in Bangalore to resort villas in Goa – we specialize in properties that define luxury living and smart investments.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
                  <h3 className="text-2xl font-bold text-blue-900 mb-2">Our Mission</h3>
                  <p className="text-blue-800">To provide exceptional real estate experiences through personalized service, market expertise, and unwavering integrity.</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
                  <h3 className="text-2xl font-bold text-purple-900 mb-2">Our Vision</h3>
                  <p className="text-purple-800">To be India's most trusted luxury real estate brand, setting new standards of excellence in property consulting.</p>
                </div>
              </div>
            </div>

            {/* Right Images */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Luxury Property 1"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Luxury Property 2"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Award Winning</div>
                    <div className="text-sm text-gray-600">Real Estate Excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Years of excellence reflected in achievements that speak to our commitment and expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 text-center border border-gray-100 hover:border-blue-200">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-xl font-semibold text-gray-800 mb-2">{stat.label}</div>
                  <div className="text-gray-600">{stat.description}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide every interaction and decision we make
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="group text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Meet Our Leadership
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced professionals dedicated to delivering exceptional real estate experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                <div className="relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <div className="text-blue-600 font-semibold mb-4">{member.position}</div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-500">Experience:</span>
                      <div className="font-semibold">{member.experience}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Specialty:</span>
                      <div className="font-semibold">{member.specialty}</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Awards & Recognition
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Industry recognition that validates our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300">
                <Award className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
                <p className="font-semibold">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default LuxuryAboutPage