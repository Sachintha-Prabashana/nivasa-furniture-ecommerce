import { useState, useEffect } from 'react';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=2000&q=80',
    heading: 'The Winter Sale',
    description: 'Integer eget at augue suspendisse in vitae enim habitant. At donec pretium ultrices ac luctus vitae nibh erat.',
    buttonText: 'Shop Now'
  },
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80',
    heading: 'Modern Minimalist',
    description: 'Discover clean lines and warm textures designed to elevate your living space into a calm sanctuary.',
    buttonText: 'Explore Living'
  },
  {
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=2000&q=80',
    heading: 'Curated Bedroom',
    description: 'Transform your nights with our newly arrived collection of premium oak beds and side tables.',
    buttonText: 'View Bedroom'
  }
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className='relative w-full h-[calc(100vh-64px)] xl:h-[calc(100vh-88px)] min-h-[500px] overflow-hidden bg-neutral-100'>
      
      {/* Background Image Slider */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            currentSlide === index ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.heading}
            className='w-full h-full object-cover'
          />
        </div>
      ))}

      {/* Gradient Overlay (Darker at bottom for text readability) */}
      <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none'></div>

      {/* Content Container positioned at the bottom */}
      <div className='absolute inset-0 p-6 sm:p-12 md:p-16 flex flex-col justify-end pb-12 pointer-events-none'>
        
        {/* Bottom Left: Typography & Button */}
        <div 
          key={currentSlide} 
          className='max-w-xl animate-[fade-in_1s_ease-in-out] pointer-events-auto'
        >
          <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-medium mb-4 tracking-tight leading-none'>
            {heroSlides[currentSlide].heading}
          </h1>
          <p className='text-white/80 text-base sm:text-lg mb-8 max-w-md font-light leading-relaxed'>
            {heroSlides[currentSlide].description}
          </p>
          <button className='bg-white text-black px-8 py-3 sm:px-10 sm:py-4 font-medium hover:bg-neutral-200 transition-colors tracking-wide text-sm sm:text-base'>
            {heroSlides[currentSlide].buttonText}
          </button>
        </div>

      </div>

    </div>
  );
}

export default Hero;
