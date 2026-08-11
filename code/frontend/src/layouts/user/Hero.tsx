import desk from '/images/hero/desk.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-cards';

const slides = [
  { label: 'Slide 1', bg: '#e63946' },
  { label: 'Slide 2', bg: '#457b9d' },
  { label: 'Slide 3', bg: '#2a9d8f' },
  { label: 'Slide 4', bg: '#e9c46a' },
  { label: 'Slide 5', bg: '#f4a261' },
  { label: 'Slide 6', bg: '#8338ec' },
  { label: 'Slide 7', bg: '#06d6a0' },
  { label: 'Slide 8', bg: '#3a86ff' },
  { label: 'Slide 9', bg: '#fb5607' },
];

function Hero() {
  return (
    <div className='hero h-full pt-6'>
      <div className='hero-content text-center w-full'>
        <div className='w-full'>
          <div className='max-w-2xl mx-auto'>
            <h1 className='text-3xl font-extralight mb-2'>20% Sell</h1>
            <h1 className='text-8xl'>Comfy Wooded Office-Desk</h1>
            <p className='py-3 text-center'>
              Wooden furnitures made of long lasting woods designed for people
              who loves tradition to last in a modern way and care.
            </p>
          </div>
          <div className='w-full flex'>
            <div className='flex-1 border'></div>
            <div className='w-2xl mx-auto'>
              <img
                src={desk}
                alt='Desk'
                className='w-full rounded-lg object-cover'
              />
            </div>
            <div className='flex-1 p-4 flex items-center justify-center'>
              <Swiper
                effect='cards'
                grabCursor={true}
                modules={[EffectCards]}
                style={{ width: '240px', height: '320px' }}
              >
                {slides.map((slide) => (
                  <SwiperSlide
                    key={slide.label}
                    style={{
                      backgroundColor: slide.bg,
                      borderRadius: '18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '1.25rem',
                    }}
                  >
                    {slide.label}
                  </SwiperSlide>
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
