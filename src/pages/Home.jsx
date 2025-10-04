import React, { useState, useEffect } from "react";
import {
  Star,
  MapPin,
  ArrowRight,
  Play,
  Award,
  Users,
  Building,
  CheckCircle,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import neeraj from "../assets/neeraj_bambla.jpeg";
import kuldeep_residency from "../assets/kuldeep-residency.jpeg";

const featuredProperties = [
  {
    id: 1,
    title: "Oceanfront Villa Paradise",
    location: "Mumbai, Maharashtra",
    price: "₹15.5 Cr",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    beds: 4,
    baths: 5,
    area: "4,500 sqft",
    features: ["Ocean View", "Private Pool", "Garden"],
  },
  {
    id: 2,
    title: "Modern Penthouse Suite",
    location: "Bangalore, Karnataka",
    price: "₹8.2 Cr",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    beds: 3,
    baths: 4,
    area: "3,200 sqft",
    features: ["City View", "Rooftop Access", "Smart Home"],
  },
  {
    id: 3,
    title: "Heritage Luxury Mansion",
    location: "New Delhi, India",
    price: "₹25 Cr",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    beds: 6,
    baths: 7,
    area: "8,000 sqft",
    features: ["Historic", "Wine Cellar", "Library"],
  },
];

const projects = [
  {
    id: 1,
    name: "The Residences at Marina Bay",
    location: "Mumbai Waterfront",
    image: neeraj,
    units: "120 Luxury Units",
    completion: "2025",
    priceRange: "₹2.5-8 Cr",
  },
  {
    id: 2,
    name: "Skyline Corporate Towers",
    location: "Gurgaon Business District",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    units: "50 Floors",
    completion: "2024",
    priceRange: "₹1.2-5 Cr",
  },
  {
    id: 3,
    name: "Green Valley Resort Homes",
    location: "Lonavala Hills",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    units: "75 Villas",
    completion: "2024",
    priceRange: "₹1.8-4.5 Cr",
  },
  {
    id: 4,
    name: "Tech Park Premium Offices",
    location: "Hyderabad HITEC City",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    units: "200 Office Spaces",
    completion: "2025",
    priceRange: "₹80L-2.5 Cr",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    position: "Tech Entrepreneur",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    rating: 5,
    text: "The team helped me find the perfect penthouse with stunning city views. Their attention to detail and understanding of luxury real estate is unmatched. Highly recommend their services!",
  },
  {
    id: 2,
    name: "Priya Sharma",
    position: "Investment Banker",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616c2c47c02?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    rating: 5,
    text: "Exceptional service from start to finish. They understood exactly what I was looking for and delivered beyond expectations. The villa I purchased is absolutely perfect for my family.",
  },
  {
    id: 3,
    name: "Amit Patel",
    position: "Business Owner",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    rating: 5,
    text: "Professional, knowledgeable, and trustworthy. They made the entire property buying process seamless and stress-free. The commercial space we acquired has exceeded our business needs.",
  },
];

const stats = [
  { icon: Building, number: "8+", label: "Successfully Delivered Project" },
  { icon: Users, number: "500+", label: "Happy Family" },
  { icon: Award, number: "15+", label: "Years Experience" },
  { icon: Star, number: "5", label: "Google Rating" },
];

const LuxuryHomePage = () => {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const next = () => {
    setStartIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setStartIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const getVisibleTestimonials = () => {
    const extended = [...testimonials, ...testimonials]; // duplicate for infinite scroll
    return extended.slice(startIndex, startIndex + visibleCount);
  };

  return (
    <>
      <div className="bg-white text-gray-800">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={kuldeep_residency}
              alt="ETR Developers, Affordable Plots in Gurugram"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
          </div>

          <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              ETR
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent block">
                Developers
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Experience the finest collection of premium properties across
              gurugram most prestigious locations
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2">
                Explore Properties
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Tour
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <Icon className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                    <div className="text-3xl font-bold mb-1">{stat.number}</div>
                    <div className="text-gray-300 text-sm">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Properties Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Featured Properties
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Handpicked luxury properties that define elegance and
                sophistication
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <div
                  key={property.id}
                  className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 font-bold text-blue-600">
                      {property.price}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-gray-500 mb-4">
                      <MapPin className="w-4 h-4 mr-2" />
                      {property.location}
                    </div>

                    <div className="flex justify-between text-sm text-gray-600 mb-4">
                      <span>{property.beds} Beds</span>
                      <span>{property.baths} Baths</span>
                      <span>{property.area}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {property.features.map((feature, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-20 px-4 bg-gray-100 text-gray-800">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our Team
              </h2>
              <p className="text-xl text-gray-800 max-w-3xl mx-auto">
                Making realty dreams a reality
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 shadow-xl"
                >
                  <div className="relative">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-48 object-cover group-hover:opacity-80 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-3">
                      {project.location}
                    </p>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Units:</span>
                        <span>{project.units}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Completion:</span>
                        <span>{project.completion}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Price Range:</span>
                        <span className="font-semibold text-blue-400">
                          {project.priceRange}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Client Testimonials
              </h2>
              <p className="text-lg text-gray-600">
                Hear what our satisfied clients have to say
              </p>
            </div>

            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-700">
                {getVisibleTestimonials().map((t, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-gray-100 rounded-3xl shadow-xl p-6 flex flex-col h-full"
                  >
                    <Quote className="w-10 h-10 text-blue-200 mb-4" />
                    <p className="text-gray-700 mb-4 flex-1">"{t.text}"</p>
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-3 mt-auto">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="text-base font-semibold text-gray-900">
                          {t.name}
                        </h4>
                        <p className="text-sm text-gray-500">{t.position}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow hover:bg-gray-100"
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>
              <button
                onClick={next}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow hover:bg-gray-100"
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Book your Visit Today
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-blue-100 leading-relaxed">
              Connect with our agents for affordable plots and discover exclusive
              opportunities tailored to your lifestyle
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2">
                Schedule Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Download Brochure
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-blue-200">Expert Support</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-blue-200">Verified Properties</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">15+</div>
                <div className="text-blue-200">Years Experience</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LuxuryHomePage;
