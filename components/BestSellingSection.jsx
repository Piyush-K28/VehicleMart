
'use client';
import { useState } from 'react';
import { FaTruck, FaCalendar, FaWeightHanging, FaBoxOpen, FaCheckCircle, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { MdLocalShipping } from 'react-icons/md';

const trucksData = [
  {
    name: 'Ashok Leyland',
    model: 'Ashok Leyland 1920 4X2 Tipper | AL192042',
    location: 'Mumbai',
    year: '2020',
    weight: '12 Ton',
    type: 'Cargo',
    availability: 'Available',
    price: '15,000',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop'
  },
  {
    name: 'Ashok Leyland',
    model: 'Ashok Leyland 1920 4X2 Tipper | AL192042',
    location: 'Mumbai',
    year: '2020',
    weight: '12 Ton',
    type: 'Cargo',
    availability: 'Available',
    price: '15,000',
    image: 'data:image/jpeg;base64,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'
  },
  {
    name: 'Ashok Leyland',
    model: 'Ashok Leyland 1920 4X2 Tipper | AL192042',
    location: 'Mumbai',
    year: '2020',
    weight: '12 Ton',
    type: 'Cargo',
    availability: 'Available',
    price: '15,000',
image :'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt6H0kFEb5vx6_rexfbYfehf5QNKvGhfcCUg&s'  },
  {
    name: 'Ashok Leyland',
    model: 'Ashok Leyland 1920 4X2 Tipper | AL192042',
    location: 'Mumbai',
    year: '2020',
    weight: '12 Ton',
    type: 'Cargo',
    availability: 'Available',
    price: '15,000',
    image: 'https://www.shutterstock.com/image-vector/white-box-truck-cargo-delivery-260nw-2176174231.jpg'
  },
  {
    name: 'Ashok Leyland',
    model: 'Ashok Leyland 1920 4X2 Tipper | AL192042',
    location: 'Mumbai',
    year: '2020',
    weight: '12 Ton',
    type: 'Cargo',
    availability: 'Available',
    price: '15,000',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBi7xmgJBVooKipXDSgqrGCAhpIfAnVYYvoA&s'
  }
];

export default function BestSellingSection() {
  const [activeTab, setActiveTab] = useState('trucks');

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Best <span className="text-yellow-500">Selling</span>
          </h2>
          <button className="flex items-center gap-2 text-gray-700 hover:text-yellow-500 transition font-medium">
            See All
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

       
        <div className="flex flex-wrap gap-4 mb-10">
          <button
            onClick={() => setActiveTab('trucks')}
            className={`px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
              activeTab === 'trucks'
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FaTruck className="w-4 h-4" />
            Trucks
          </button>
          <button
            onClick={() => setActiveTab('pickup')}
            className={`px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
              activeTab === 'pickup'
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-200'
            }`}
          >
            <MdLocalShipping className="w-4 h-4" />
            Pickup Trucks
          </button>
          <button
            onClick={() => setActiveTab('tipper')}
            className={`px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
              activeTab === 'tipper'
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FaTruck className="w-4 h-4" />
            Tipper
          </button>
          <button
            onClick={() => setActiveTab('trailer')}
            className={`px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
              activeTab === 'trailer'
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FaTruck className="w-4 h-4" />
            Trailer
          </button>
          <button
            onClick={() => setActiveTab('machinery')}
            className={`px-6 py-3 rounded-full font-medium transition flex items-center gap-2 ${
              activeTab === 'machinery'
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FaTruck className="w-4 h-4" />
            Machinery
          </button>
        </div>

        
        <div className="relative">
          
      <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition">
            <FaChevronLeft className="w-5 h-5 text-gray-700" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {trucksData.map((truck, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                
                <div className="relative">
                  <img
                    src={truck.image}
                    alt={truck.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-gray-900 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                    <span>📍</span> {truck.location}
                  </div>
                </div>

                <div className="p-4">
                     <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {truck.name}
                      </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {truck.model}
                  </p>

                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex flex-col items-center p-2 bg-gray-50 rounded">
                      <FaCalendar className="w-4 h-4 text-gray-400 mb-1" />
                      <span className="text-xs text-gray-500">Year</span>
                      <span className="text-sm font-semibold text-gray-900">{truck.year}</span>
                    </div>
                    <div className="flex flex-col items-center p-2 bg-gray-50 rounded">
                      <FaWeightHanging className="w-4 h-4 text-gray-400 mb-1" />
                      <span className="text-xs text-gray-500">Weight</span>
                      <span className="text-sm font-semibold text-gray-900">{truck.weight}</span>
                    </div>
                    <div className="flex flex-col items-center p-2 bg-gray-50 rounded">
                      <FaBoxOpen className="w-4 h-4 text-gray-400 mb-1" />
                      <span className="text-xs text-gray-500">Type</span>
                      <span className="text-sm font-semibold text-gray-900">{truck.type}</span>
                    </div>
                    <div className="flex flex-col items-center p-2 bg-gray-50 rounded">
                      <FaCheckCircle className="w-4 h-4 text-green-500 mb-1" />
                      <span className="text-xs text-gray-500">Status</span>
                      <span className="text-sm font-semibold text-gray-900">{truck.availability}</span>
                    </div>
                  </div>

                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-xs text-gray-500">EMI Started from</span>
                    </div>
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-2xl font-bold text-yellow-500">₹{truck.price}</span>
                      <span className="text-sm text-gray-500">/month</span>
                    </div>
                    <button className="w-full py-2 text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition flex items-center justify-center gap-2">
                      See details
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

         
          <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition">
            <FaChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  );
}