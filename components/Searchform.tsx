'use client';
import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';

export default function SearchForm() {
  const [vehicleType, setVehicleType] = useState('new-truck');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<{[key: string]: string}>({
    'new-truck': '',
    'used-truck': '',
    'sell-truck': ''
  });
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  const brands = ['Mahindra', 'Tata', 'Ashok Leyland', 'Mercedes'];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleBrandSelect = (type: string, brand: string) => {
    setSelectedBrand(prev => ({ ...prev, [type]: brand }));
    setOpenDropdown(null);
  };

  const toggleDropdown = (type: string) => {
    setOpenDropdown(openDropdown === type ? null : type);
  };

  return (
    <section className="bg-white py-8 -mt-16 relative z-10">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto border border-gray-100">
          <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-4" ref={dropdownRef}>
            <div className="relative">
              <button
                onClick={() => {
                  setVehicleType('new-truck');
                  toggleDropdown('new-truck');
                }}
                className={`px-6 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  vehicleType === 'new-truck'
                    ? 'bg-white text-gray-900 border-b-2 border-orange-500'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                New Truck {selectedBrand['new-truck'] && `(${selectedBrand['new-truck']})`}
                <ChevronDown className="h-4 w-4" />
              </button>
              {openDropdown === 'new-truck' && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[200px] z-50">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => handleBrandSelect('new-truck', brand)}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setVehicleType('used-truck');
                  toggleDropdown('used-truck');
                }}
                className={`px-6 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  vehicleType === 'used-truck'
                    ? 'bg-white text-gray-900 border-b-2 border-orange-500'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Used Truck {selectedBrand['used-truck'] && `(${selectedBrand['used-truck']})`}
                <ChevronDown className="h-4 w-4" />
              </button>
              {openDropdown === 'used-truck' && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[200px] z-50">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => handleBrandSelect('used-truck', brand)}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setVehicleType('sell-truck');
                  toggleDropdown('sell-truck');
                }}
                className={`px-6 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  vehicleType === 'sell-truck'
                    ? 'bg-white text-gray-900 border-b-2 border-orange-500'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sell a Truck {selectedBrand['sell-truck'] && `(${selectedBrand['sell-truck']})`}
                <ChevronDown className="h-4 w-4" />
              </button>
              {openDropdown === 'sell-truck' && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[200px] z-50">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => handleBrandSelect('sell-truck', brand)}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setVehicleType('finance')}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                vehicleType === 'finance'
                  ? 'bg-white text-gray-900 border-b-2 border-orange-500'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Finance
            </button>
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full px-6 py-4 pr-12 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 text-lg"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition">
              <Search className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}