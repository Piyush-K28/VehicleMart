
'use client';
import { useState } from 'react';
import { Menu, X, ChevronDown, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
     
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>Delhi NCR</span>
                <ChevronDown className="h-3 w-3" />
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>English</span>
                <ChevronDown className="h-3 w-3" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="h-4 w-4" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>

      
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          
          <Link href="/" className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Cavalo Logo" 
              className="h-16 w-auto object-contain"
            />
          </Link>

         
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/vehicles?type=trucks" className="text-gray-700 hover:text-orange-500 transition font-medium flex items-center gap-1">
              🚚 Truck
            </Link>
            <Link href="/vehicles?type=buses" className="text-gray-700 hover:text-orange-500 transition font-medium flex items-center gap-1">
              🚌 Buses
            </Link>
            <Link href="/vehicles?type=3wheelers" className="text-gray-700 hover:text-orange-500 transition font-medium flex items-center gap-1">
              🚗 3Wheelers
            </Link>
            <Link href="/vehicles?type=tractors" className="text-gray-700 hover:text-orange-500 transition font-medium flex items-center gap-1">
              🚜 Tractors
            </Link>
            <Link href="/vehicles?type=machinery" className="text-gray-700 hover:text-orange-500 transition font-medium flex items-center gap-1">
              🏗️ Machinery
            </Link>
          </nav>

          
          <div className="hidden md:flex items-center">
            <button className="px-6 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-full hover:bg-yellow-500 transition border-2 border-gray-900">
              Login / Signup
            </button>
          </div>

          
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

       
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link href="/vehicles?type=trucks" className="text-gray-700 hover:text-orange-500">🚚 Truck</Link>
              <Link href="/vehicles?type=buses" className="text-gray-700 hover:text-orange-500">🚌 Buses</Link>
              <Link href="/vehicles?type=3wheelers" className="text-gray-700 hover:text-orange-500">🚗 3Wheelers</Link>
              <Link href="/vehicles?type=tractors" className="text-gray-700 hover:text-orange-500">🚜 Tractors</Link>
              <Link href="/vehicles?type=machinery" className="text-gray-700 hover:text-orange-500">🏗️ Machinery</Link>
              <button className="px-6 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-full hover:bg-yellow-500 border-2 border-gray-900">
                Login / Signup
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}