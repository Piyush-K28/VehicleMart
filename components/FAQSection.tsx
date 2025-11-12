
'use client';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Why buy a used truck from Cavalo?',
      answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in',
    },
    {
      question: 'What makes cavalo the best place to sell my truck?',
      answer:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in'
    },
    {
      question: 'Will Cavalo help me in arranging for finance?',
      answer:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in'
    },
    {
      question: 'How long does it take to sell my truck?',
      answer:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in'
    },
    {
      question: 'What all factors impact the price of my truck?',
      answer:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in'
    },
    {
      question: 'How much fee do you charge for RC Transfer?',
      answer:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin in purus a nulla congue molestie. In ac scelerisque metus. Maecenas feugiat nisl risus, vitae convallis massa sodales vitae. Sed ultrices, sem mollis imperdiet aliquet, ex arcu iaculis est, quis venenatis ante enim non odio. Cras a justo euismod, ornare nunc eget, consectetur lacus. Cras a nisl vel justo tincidunt aliquet a ut mauris. Ut commodo consectetur tortor vitae sodales. Aliquam vel mi eget tellus egestas efficitur. Praesent sollicitudin molestie erat, quis suscipit sem faucibus in'
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-7xl mx-auto">
        
          <div className="lg:sticky lg:top-8">
           
            <div className="mb-8">
              <img
                src="https://media.istockphoto.com/id/1045876492/photo/signing-a-contract.jpg?s=612x612&w=0&k=20&c=XO7Jr4UkBunpLox_e8PXSo0Fcr3T8EhwMDJ8mRsSGCA="
                alt="FAQ Illustration"
                className="w-full max-w-md ml-20px"
              />
            </div>

            
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                FAQs
              </h2>
              <p className="text-gray-600 text-lg">
                Frequently Asked Questions
              </p>
              <p className="text-gray-500 mt-2">
                Here are some common questions about Cavalo.
              </p>
            </div>
          </div>

          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-yellow-500 transition-colors"
              >
                
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-yellow-500" />
                    ) : (
                      <Plus className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>

                
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="p-5 pt-0 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}