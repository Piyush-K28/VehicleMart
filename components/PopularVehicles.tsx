'use client';
import { useState } from 'react';

interface VehicleItem {
  name: string;
  count: string;
}

interface CategoryCard {
  title: string;
  icon: string;
  vehicles: VehicleItem[];
}

export default function PopularVehicles() {
  const categories: CategoryCard[] = [
    {
      title: 'Commercial Vehicles',
      icon: '🚚',
      vehicles: [
        { name: 'Box Trucks', count: '5162' },
        { name: 'Car transporters', count: '5162' },
        { name: 'Dump trucks', count: '5162' },
        { name: 'Refrigerated trucks', count: '5162' },
        { name: 'Tow trucks', count: '5162' },
      ],
    },
    {
      title: 'Commercial Vehicles',
      icon: '🚚',
      vehicles: [
        { name: 'Box Trucks', count: '5162' },
        { name: 'Car transporters', count: '5162' },
        { name: 'Dump trucks', count: '5162' },
        { name: 'Refrigerated trucks', count: '5162' },
        { name: 'Tow trucks', count: '5162' },
      ],
    },
    {
      title: 'Commercial Vehicles',
      icon: '🚚',
      vehicles: [
        { name: 'Box Trucks', count: '5162' },
        { name: 'Car transporters', count: '5162' },
        { name: 'Dump trucks', count: '5162' },
        { name: 'Refrigerated trucks', count: '5162' },
        { name: 'Tow trucks', count: '5162' },
      ],
    },
    {
      title: 'Commercial Vehicles',
      icon: '🚚',
      vehicles: [
        { name: 'Box Trucks', count: '5162' },
        { name: 'Car transporters', count: '5162' },
        { name: 'Dump trucks', count: '5162' },
        { name: 'Refrigerated trucks', count: '5162' },
        { name: 'Tow trucks', count: '5162' },
      ],
    },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Popular vehicle types organized{' '}
            <span className="text-yellow-500">by category</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
            >
             
              <div className="flex items-center gap-2 mb-6">
                <h3 className="text-lg font-bold text-gray-900">
                  {category.title}
                </h3>
                <span className="text-2xl">{category.icon}</span>
              </div>

            
              <div className="space-y-3">
                {category.vehicles.map((vehicle, vIndex) => (
                  <div
                    key={vIndex}
                    className="flex justify-between items-center text-sm hover:text-yellow-500 cursor-pointer transition-colors"
                  >
                    <span className="text-gray-700 hover:text-yellow-500">
                      {vehicle.name}
                    </span>
                    <span className="text-gray-400">{vehicle.count}</span>
                  </div>
                ))}
              </div>

             
              <div className="mt-6 pt-4 border-t border-gray-200">
                <button className="text-gray-900 font-semibold text-sm flex items-center gap-2 hover:text-yellow-500 transition-colors">
                  View all
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}