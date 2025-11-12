// components/TextBanner.tsx
export default function TextBanner() {
  return (
    <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Looking to Sell Your Vehicle?
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Get the best price for your car, bike, or commercial vehicle. 
            Our expert team ensures a hassle-free selling experience with instant valuations and quick payments.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-3 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition">
              Sell Your Vehicle Now
            </button>
            <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition">
              Get Free Valuation
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500 mb-2">24 Hours</div>
              <p className="text-gray-400">Quick Payment</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500 mb-2">5000+</div>
              <p className="text-gray-400">Happy Sellers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500 mb-2">100%</div>
              <p className="text-gray-400">Hassle Free</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}