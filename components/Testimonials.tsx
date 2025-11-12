
'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  text: string;
  name: string;
  location: string;
  image: string;
}

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in ",
      name: "Manish Thukral",
      location: "Gujrat",
      image: "https://assets.techcircle.in/uploads/article-image/2012/11/thumb/rajic-sodhi-3766.jpg",
    },
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in",
      name: "Rajesh Kumar",
      location: "Mumbai",
      image: "https://assets.techcircle.in/uploads/article-image/2012/11/thumb/rajic-sodhi-3766.jpg",
    },
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in",
      name: "Priya Sharma",
      location: "Delhi",
      image: "data:image/jpeg;base64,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",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-16 bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Customer <span className="text-yellow-500">Testimonials</span>
          </h2>
          <p className="text-gray-400 mt-3 text-lg">
            What our happy customers have to say about us!
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center relative">
                
                <div className="absolute top-8 left-8 flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                </div>

                <div className="mt-12">
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
                    {testimonials[currentIndex].text}
                  </p>

                  <div>
                    <h4 className="text-yellow-500 font-bold text-xl">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative h-64 md:h-auto">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent md:hidden"></div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-yellow-500 w-8'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}