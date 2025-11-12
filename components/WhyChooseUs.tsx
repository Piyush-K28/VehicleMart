// components/WhyChooseUs.tsx
import { Shield, Clock, ThumbsUp, BadgeCheck, Headphones, TrendingUp } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Shield className="h-10 w-10" />,
      title: 'Verified Vehicles',
      description: 'Every vehicle undergoes thorough inspection and verification before listing'
    },
    {
      icon: <Clock className="h-10 w-10" />,
      title: 'Quick Process',
      description: 'Buy or sell your vehicle in as little as 24 hours with our streamlined process'
    },
    {
      icon: <ThumbsUp className="h-10 w-10" />,
      title: 'Best Prices',
      description: 'Get competitive market prices backed by comprehensive market analysis'
    },
    {
      icon: <BadgeCheck className="h-10 w-10" />,
      title: 'Quality Assurance',
      description: 'All vehicles come with detailed reports and quality certifications'
    },
    {
      icon: <Headphones className="h-10 w-10" />,
      title: '24/7 Support',
      description: 'Our dedicated team is always available to assist you at every step'
    },
    {
      icon: <TrendingUp className="h-10 w-10" />,
      title: 'Easy Financing',
      description: 'Flexible financing options with quick approval from partner banks'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Us to Buy Your Vehicle
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Experience the difference with our customer-first approach and comprehensive services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="text-yellow-500 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Find Your Perfect Vehicle?
          </h3>
          <p className="text-lg text-yellow-50 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who found their dream vehicles with us
          </p>
          <button className="px-10 py-4 bg-white text-yellow-500 font-bold rounded-lg hover:bg-gray-100 transition text-lg">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
}