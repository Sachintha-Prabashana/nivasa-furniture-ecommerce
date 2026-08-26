import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is your return policy?',
    answer:
      'We offer a 30-day return policy on all standard furniture pieces. If you are not completely satisfied with your purchase, you may return it in its original condition for a full refund, minus return shipping costs.',
  },
  {
    question: 'Do you offer international shipping?',
    answer:
      'Currently, we offer shipping throughout the country and to select international destinations. Please contact our support team for a custom shipping quote if you are located outside our standard delivery zones.',
  },
  {
    question: 'How long do bespoke pieces take to arrive?',
    answer:
      'Our custom and bespoke pieces are handcrafted to order. Depending on the complexity and materials selected, production typically requires 6-8 weeks, followed by standard shipping times.',
  },
  {
    question: 'Are your materials sustainably sourced?',
    answer:
      'Absolutely. We are committed to environmental stewardship and exclusively partner with FSC-certified suppliers. Our fabrics are ethically sourced, and our wood finishes are strictly low-VOC.',
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className='w-full px-4 sm:px-8 lg:px-16 pt-20 md:pt-32 bg-white'>
      <div className='max-w-[800px] mx-auto'>
        <div className='text-center mb-12 md:mb-16'>
          <h2
            className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 mb-6'
            style={{ fontFamily: '"Inter", sans-serif' }}
          >
            Frequently Asked Questions
          </h2>
          <p className='text-neutral-500 text-sm sm:text-base'>
            Everything you need to know about our products, shipping, and return
            policies.
          </p>
        </div>

        <div className='flex flex-col gap-4'>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-transparent bg-[#f9f8f6] shadow-[0_2px_15px_rgba(0,0,0,0.03)]' : 'border-neutral-200 bg-white hover:border-neutral-300'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className='w-full px-6 py-5 sm:py-6 flex items-center justify-between text-left focus:outline-none'
                >
                  <span
                    className={`font-semibold pr-8 transition-colors ${isOpen ? 'text-[#a77348]' : 'text-neutral-900'}`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#a77348]' : 'text-neutral-400'}`}
                  />
                </button>

                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className='text-neutral-600 text-sm sm:text-base leading-relaxed'>
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FAQ;
