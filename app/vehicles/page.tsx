// For routing purposes baased on vehicle type
'use client';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function VehiclesPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'trucks';
  
  const vehicleTypes: Record<string, string> = {
    trucks: 'Trucks',
    buses: 'Buses',
    '3wheelers': '3 Wheelers',
    tractors: 'Tractors',
    machinery: 'Machinery'
  };

  const displayName = vehicleTypes[type] || 'Trucks';

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      
      <section className="relative h-[400px] bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
            Browse the {displayName} Page
          </h1>
        </div>
      </section>

        
      <section className="py-16">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-600 text-lg">
            {displayName} listings and content will be displayed here...
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}