import desk from '/images/hero/desk.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-cards';
import { ArrowRight } from 'lucide-react';

const slides = Array.from({ length: 9 }, (_, i) => ({
  label: `Slide ${i + 1}`,
  image: `/images/hero/slides/sm/chair${i + 1}.png`,
}));

function Hero() {
  return (
    <div
      className='hero pt-6'
      style={{
        backgroundImage: "url('/images/bg/hero.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className='hero-content text-center w-full'>
        <div className='w-full'>
          {/* Heading — scale down on small screens */}
          <div className='max-w-2xl mx-auto mb-0'>
            <h1 className='text-2xl sm:text-3xl font-extralight mb-2'>
              20% Sell
            </h1>
            <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none'>
              Comfy Wooded Office-Desk
            </h1>
            <p className='pt-3 pb-0 max-w-xl mx-auto text-center text-neutral-950/60 text-sm sm:text-base'>
              Wooden furnitures made of long lasting woods designed for people
              who loves tradition to last in a modern way and care.
            </p>
            <button>
              <span className='btn btn-netural-50 mt-6'>
                Shop Now
                <ArrowRight />
              </span>
            </button>
          </div>

          {/* Three columns — stack vertically on mobile, row on md+ */}
          <div className='w-full flex flex-col md:flex-row items-center gap-6 md:gap-0 mt-0'>
            {/* Left panel */}
            <div className='w-full md:w-[20%] flex flex-col gap-7 justify-center items-center'></div>

            {/* Center — product image */}
            <div className='w-full md:w-[55%] mx-auto'>
              <img
                src={desk}
                alt='Desk'
                className='w-full rounded-lg object-cover'
              />
            </div>

            {/* Right — stacked card swiper */}
            <div className='w-full md:w-[25%] p-4 flex items-center justify-center rotate-16'>
              <Swiper
                effect='cards'
                grabCursor={true}
                modules={[EffectCards]}
                style={{
                  width: 'clamp(160px, 22vw, 240px)',
                  height: 'clamp(210px, 30vw, 320px)',
                }}
              >
                {slides.map((slide) => (
                  <SwiperSlide
                    key={slide.label}
                    style={{
                      borderRadius: '18px',
                      backgroundImage: `url(${slide.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'top',
                      overflow: 'hidden',
                      backgroundColor: '#f0f0f0',
                    }}
                  />
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
