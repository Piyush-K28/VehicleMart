// components/BrandSection.tsx
export default function BrandSection() {
  const brands = [
    { name: 'Maruti Suzuki', logo: 'MS' },
    { name: 'Hyundai', logo: 'HY' },
    { name: 'Honda', logo: 'HO' },
    { name: 'Tata', logo: 'TA' },
    { name: 'Mahindra', logo: 'MA' },
    { name: 'Toyota', logo: 'TO' },
    { name: 'Ford', logo: 'FO' },
    { name: 'Volkswagen', logo: 'VW' },
    { name: 'Renault', logo: 'RE' },
    { name: 'Nissan', logo: 'NI' },
    { name: 'Kia', logo: 'KI' },
    { name: 'MG', logo: 'MG' }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Browse by Brand
          </h2>
          <p className="text-gray-600 text-lg">
            Choose from top automotive brands
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-7xl mx-auto mb-10">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-yellow-500 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            >
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold text-xl">
                    {brand.logo}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-center group-hover:text-yellow-500 transition">
                  {brand.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="px-10 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold rounded-lg hover:bg-yellow-600 hover:text-white transition">
            View All Brands
          </button>
        </div>
      </div>
    </section>
  );
}