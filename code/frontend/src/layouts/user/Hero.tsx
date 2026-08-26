import { Play, Pause } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Hero() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress from 0 to 1 based on 400px of scrolling
      const progress = Math.min(window.scrollY / 400, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className='relative w-full pt-10 sm:pt-16 pb-0 flex flex-col items-center overflow-x-clip  min-h-[calc(100vh-88px)]'>
      {/* Decorative Floating Images (Replacing bg image) */}
      <img
        src='/images/hero/1.png'
        alt=''
        className='absolute top-[10%] -left-16 sm:left-[-5%] md:left-0 w-64 sm:w-80 md:w-100 lg:w-125 h-auto object-contain opacity-95 z-0 pointer-events-none animate-[fade-in_1.5s_ease-out]'
      />
      <img
        src='/images/hero/2.png'
        alt=''
        className='absolute top-[5%] -right-20 sm:-right-10 md:-right-20 lg:-right-32 xl:-right-40 w-64 sm:w-80 md:w-100 lg:w-125 h-auto object-contain opacity-95 z-0 pointer-events-none animate-[fade-in_1.5s_ease-out]'
      />
      <img
        src='/images/hero/3.png'
        alt=''
        className='absolute top-[45%] md:top-[50%] lg:top-[55%] right-0 sm:right-10 md:right-0 lg:right-4 xl:right-10 w-32 sm:w-48 md:w-50 lg:w-70 h-auto object-contain opacity-90 z-0 pointer-events-none animate-[fade-in_2s_ease-out]'
      />

      {/* Centered Typography with Entrance Animation */}
      <div className='text-center px-4 max-w-4xl mx-auto z-10 animate-[fade-in_1s_ease-out]'>
        <h1
          className='text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] text-[#3e352d] leading-[1.05] mb-6 font-light'
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          Transform Your Space with Our Exquisite Furniture
        </h1>
        <p
          className='text-[#6e6b66] font-light max-w-xl mx-auto mb-8 text-lg sm:text-xl'
          style={{ fontFamily: '"Poppins", sans-serif' }}
        >
          Discover the perfect balance of form and function. Pieces crafted to
          elevate your everyday living.
        </p>
        <button className='group relative overflow-hidden bg-[#4a4036] text-white px-10 py-4 rounded-full text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-[#2d2620] shadow-xl hover:shadow-2xl mb-8 sm:mb-12'>
          <Link to='/categories' className='relative z-10'>
            <span className='relative z-10'>Shop Collection</span>
          </Link>
          <div className='absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out'></div>
        </button>
      </div>

      {/* Hero Video with Reveal & Scroll Expansion Animation */}
      <div className='w-full mx-auto relative z-30 animate-[fade-in_1.5s_ease-out] flex-1 flex flex-col items-center justify-end -mb-32 sm:-mb-56 md:-mb-72'>
        <div
          className='relative overflow-hidden shadow-2xl shadow-black/20 group'
          style={{
            width: `${50 + scrollProgress * 50}%`,
            borderRadius: `${(1 - scrollProgress) * 3}rem`,
          }}
        >
          <video
            ref={videoRef}
            src='/videos/hero/1.mp4'
            autoPlay
            loop
            muted
            playsInline
            className='w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-[20s] ease-out'
            style={{ maxHeight: '80vh' }}
          />
          {/* Subtle inner overlay for physical depth & contrast */}
          <div className='absolute inset-0 bg-black/10 pointer-events-none transition-opacity duration-300 group-hover:bg-black/20'></div>

          {/* Inner ring that also loses its border-radius dynamically */}
          <div
            className='absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none'
            style={{ borderRadius: `${(1 - scrollProgress) * 3}rem` }}
          ></div>

          {/* Large Animated Play Button overlay */}
          <button
            onClick={togglePlay}
            className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group/btn z-10'
          >
            {/* Pulse effect rings */}
            <div className='absolute inset-0 bg-white/30 rounded-full animate-ping opacity-75'></div>
            <div className='absolute -inset-2.5 bg-white/20 rounded-full animate-pulse opacity-50'></div>

            {/* Main Button Component */}
            <div className='relative w-16 h-16 sm:w-20 sm:h-20 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-[#4a4036] shadow-2xl group-hover/btn:scale-110 group-hover/btn:bg-white transition-all duration-300'>
              {isPlaying ? (
                <Pause className='w-6 h-6 sm:w-8 sm:h-8 fill-current' />
              ) : (
                <Play className='w-6 h-6 sm:w-8 sm:h-8 fill-current ml-1' />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Torn Edge / Wavy Bottom Effect - Refined curve */}
      <div
        className='w-full h-24 sm:h-40 bg-white relative -mt-8 sm:-mt-12 z-20'
        style={{ clipPath: 'ellipse(120% 100% at 50% 100%)' }}
      ></div>
    </div>
  );
}

export default Hero;
