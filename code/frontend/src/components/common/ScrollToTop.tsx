import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className='fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50'>
      <button
        onClick={scrollToTop}
        className={`p-3 sm:p-4 bg-[#4a4036] text-white rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:bg-[#2d2620] hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-300 ease-out ${
          isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label='Scroll to top'
      >
        <ArrowUp className='w-5 h-5 sm:w-6 sm:h-6' strokeWidth={2.5} />
      </button>
    </div>
  );
}
