import React, { useState } from "react";
import {
  MapPin,
  Star,
  ArrowRight,
  Building,
  Home,
  TreePine,
  Building2,
} from "lucide-react";
import kuldeep_enclave from "../assets/kuldeep-enclave-1.jpeg";
import kuldeep from "../assets/kuldeep-enclave.jpeg";
import kuldeep_residency from "../assets/kuldeep-residency.jpeg";
import kuldeep_habitate from "../assets/kuldeep-habitat.jpeg";
import kuldeep_phase2 from "../assets/phase2.jpeg";
import kuldeep_phase3 from "../assets/phase3.jpeg";


const propertyData = {
  apartments: [
    {
      id: 1,
      name: "Kuldeep Enclaves",
      location: "Gurugram, Haryana",
      price: "Delivered",
      image: kuldeep_enclave,
      description:
        "‘The Kuldeep Enclave’ Project Located in Alipur, Sohna Road & Delhi-Mumbai Expressway .Just 200 Mtr. from Sohna-Gurgaon Highway & Delhi-Mumbai Expressway.",
      rating: 4.8,
      features: ["24/7 electricity", "24ft wide roads", "Water", "Gated community"],
    },
    {
      id: 2,
      name: "The Kuldeep Residency",
      location: "Gurugram, Haryana",
      price: "Delivered",
      image: kuldeep_residency,
      description:
        "Contemporary high-rise living with smart home technology and premium finishes in the heart of the capital.",
      rating: 4.6,
      features: ["24/7 electricity", "24ft wide roads", "Water", "Gated community"],
    },
    {
      id: 3,
      name: "The Kuldeep Habitat",
      location: "Gurugram, Haryana",
      price: "Delivered",
      image: kuldeep_habitate,
      description:
        "‘The Kuldeep Habitat’ Project Located in Bhondsi, Sohna Road near Country Inn Hotel & Ghamroj Toll Plaza.Just 200 Mtr. from Sohna - Gurgaon Highway.",
      rating: 4.7,
      features: ["24/7 electricity", "24ft wide roads", "Water", "Gated community"],
    },
  ],
  villas: [
    {
      id: 4,
      name: "Green Valley Villas",
      location: "Bangalore, Karnataka",
      price: "₹2.5 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description:
        "Premium gated villa community surrounded by lush greenery with private gardens and exclusive amenities.",
      rating: 4.9,
      features: ["Private Garden", "Golf Course", "Security", "Pool"],
    },
    {
      id: 5,
      name: "Royal Retreat Villas",
      location: "Goa, India",
      price: "₹3.8 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description:
        "Beachfront luxury villas with private beach access and world-class hospitality services.",
      rating: 5.0,
      features: ["Beach Access", "Butler Service", "Spa", "Wine Cellar"],
    },
    {
      id: 6,
      name: "Hillside Estates",
      location: "Lonavala, Maharashtra",
      price: "₹1.8 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description:
        "Scenic hillside villas offering tranquil living with panoramic valley views and premium amenities.",
      rating: 4.5,
      features: [
        "Valley View",
        "Hiking Trails",
        "Meditation Center",
        "Organic Farm",
      ],
    },
  ],
  commercial: [
    {
      id: 7,
      name: "Kuldeep Enclave Phase 1",
      location: "Sohna-Gurgaon, Haryana",
      price: "OnCall",
      image: kuldeep,
      description:
        "‘The Kuldeep Enclave’ Project Located in Alipur, Sohna Road & Delhi-Mumbai Expressway .Just 200 Mtr. from Sohna-Gurgaon Highway & Delhi-Mumbai Expressway.",
      rating: 4.4,
      features: ["24/7 electricity", "24ft wide roads", "Water", "Gated community"],
    },
    {
      id: 8,
      name: "Kuldeep Enclave Phase 2",
      location: "Sohna-Gurgaon, Haryana",
      price: "OnCall",
      image: kuldeep_phase2,
      description:
        "‘The Kuldeep Enclave’ Project Located in Alipur, Sohna Road & Delhi-Mumbai Expressway .Just 200 Mtr. from Sohna-Gurgaon Highway & Delhi-Mumbai Expressway.",
      rating: 4.6,
      features: ["24/7 electricity", "24ft wide roads", "Water", "Gated community"],
    },
    {
      id: 9,
      name: "Kuldeep Enclave Phase 3",
      location: "Sohna-Gurgaon, Haryana",
      price: "₹45000 / sq. yard",
      image: kuldeep_phase3,
      description:
        "‘The Kuldeep Enclave’ Project Located in Alipur, Sohna Road & Delhi-Mumbai Expressway .Just 200 Mtr. from Sohna-Gurgaon Highway & Delhi-Mumbai Expressway.",
      rating: 4.3,
      features: ["24/7 electricity", "24ft wide roads", "Water", "Gated community", "Custumizable Plots"],
    },
  ],
  luxury: [
    {
      id: 10,
      name: "The Oberoi Residences",
      location: "Mumbai, Maharashtra",
      price: "₹15 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description:
        "Ultra-luxury penthouses with hotel-managed services, private elevators, and unmatched opulence.",
      rating: 5.0,
      features: ["Hotel Services", "Private Elevator", "Butler", "Helipad"],
    },
    {
      id: 11,
      name: "Imperial Estates",
      location: "New Delhi, India",
      price: "₹25 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description:
        "Palatial residences with bespoke interiors, private courtyards, and exclusive diplomatic quarter location.",
      rating: 5.0,
      features: [
        "Diplomatic Area",
        "Private Courtyard",
        "Art Gallery",
        "Wine Vault",
      ],
    },
    {
      id: 12,
      name: "Platinum Towers",
      location: "Bangalore, Karnataka",
      price: "₹8 Cr onwards",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description:
        "Exclusive high-rise luxury with sky lounges, infinity pools, and personalized concierge services.",
      rating: 4.8,
      features: ["Sky Lounge", "Infinity Pool", "Concierge", "Private Cinema"],
    },
  ],
};

const tabs = [
  {
    id: "apartments",
    name: "Our Deliver Projects",
    icon: Building,
    color: "bg-blue-600",
  },
  // { id: "villas", name: "Villas", icon: Home, color: "bg-green-600" },
  {
    id: "commercial",
    name: "Running Projects",
    icon: Building2,
    color: "bg-purple-600",
  },
  // { id: "luxury", name: "Luxury", icon: Star, color: "bg-amber-600" },
];

const PropertyCard = ({ property }) => (
  <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-gray-200">
    <div className="relative overflow-hidden">
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
        <span className="text-sm font-semibold text-gray-800">
          {property.rating}
        </span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>

    <div className="p-6">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
          {property.name}
        </h3>
        <div className="flex items-center text-gray-500 text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          {property.location}
        </div>
      </div>

      <p className="text-gray-600 mb-4 leading-relaxed">
        {property.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {property.features.slice(0, 4).map((feature, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
          >
            {feature}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold text-blue-600">{property.price}</div>
        <button className="group/btn flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2.5 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl">
          Get Details
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </div>
);

const LuxuryPropertyShowcase = () => {
  const [activeTab, setActiveTab] = useState("apartments");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white py-20 px-4 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
            Project
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Discover exceptional real estate opportunities across India's most
            prestigious locations
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-xl border border-white/20">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? `${tab.color} text-white shadow-lg transform scale-105`
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.name}
                <span className="bg-white/20 text-xs px-2 py-1 rounded-full">
                  {propertyData[tab.id].length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Property Grid */}
        <div className="pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {propertyData[activeTab].map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-3xl p-12 text-gray-800">
            <h3 className="text-3xl text-gray-800 font-bold mb-4">
              Ready to Find Your Dream Property?
            </h3>
            <p className="text-gray-800 mb-8 max-w-2xl mx-auto">
              Connect with our expert consultants for personalized property
              recommendations and exclusive deals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-xl">
                Schedule Consultation
              </button>
              <button className="border-2 border-blue-500 text-gray-800 px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-colors">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuxuryPropertyShowcase;
