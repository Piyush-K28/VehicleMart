
'use client';
import { useRouter } from 'next/navigation';
import { FaTruckMoving, FaBus, FaTractor } from 'react-icons/fa';
import { MdConstruction } from 'react-icons/md';
import { IoIosBicycle } from 'react-icons/io';

export default function VehicleSection() {
  const router = useRouter();

  const vehicleTypes = [
    { name: 'Trucks', icon: <FaTruckMoving className="w-16 h-16 text-yellow-500" />, route: 'trucks' },
    { name: 'Buses', icon: <FaBus className="w-16 h-16 text-yellow-500" />, route: 'buses' },
    { name: '3 Wheelers', icon: <IoIosBicycle className="w-16 h-16 text-yellow-500" />, route: '3wheelers' },
    { name: 'Tractors', icon: <FaTractor className="w-16 h-16 text-yellow-500" />, route: 'tractors' },
    { name: 'Machinery', icon: <MdConstruction className="w-16 h-16 text-yellow-500" />, route: 'machinery' },
  ];

  const handleVehicleClick = (route: string) => {
    router.push(`/vehicles?type=${route}`);
  };

  return (
    <>
    
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Vehicle <span className="text-yellow-500">Type</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {vehicleTypes.map((vehicle, index) => (
              <div
                key={index}
                onClick={() => handleVehicleClick(vehicle.route)}
                className="flex flex-col items-center justify-center p-6 hover:scale-110 transition-transform duration-300 cursor-pointer group"
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform">
                  {vehicle.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-center text-lg">
                  {vehicle.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-gradient-to-br from-yellow-100 via-yellow-50 to-yellow-100 relative overflow-hidden">
      
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full opacity-30 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Find Your <br />
                <span className="text-yellow-500">Perfect Trucks</span>
              </h2>
              <p className="text-gray-700 text-lg mb-4">
                Not sure what you're looking for?
              </p>
              <p className="text-gray-700 text-lg mb-8">
                Answer a few questions to discover the best fit for you.
              </p>
              <button className="px-8 py-4 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 transition shadow-lg text-lg flex items-center gap-2">
                Start Quiz
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

           
            <div className="relative">
            
              <div className="absolute inset-0 flex items-center justify-center opacity-10 z-0">
                <span className="text-8xl font-bold text-gray-400">CAVALO</span>
              </div>
              
              <img
                src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&h=500&fit=crop"
                alt="Yellow Truck"
                className="w-full h-auto object-contain relative z-10 drop-shadow-2xl"
              />
              
             
              <div className="absolute bottom-4 left-4 text-gray-400 text-sm opacity-50 z-20">
                THE WORLD OF VEHICLES
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}