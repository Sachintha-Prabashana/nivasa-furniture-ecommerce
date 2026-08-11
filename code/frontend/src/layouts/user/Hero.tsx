import desk from '/images/hero/desk.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-cards';

const slides = Array.from({ length: 9 }, (_, i) => ({
  label: `Slide ${i + 1}`,
  image: `/images/hero/slides/sm/chair${i + 1}.png`,
}));

function Hero() {
  return (
    <div className='hero pt-6'>
      <div className='hero-content text-center w-full'>
        <div className='w-full'>
          <div className='max-w-2xl mx-auto'>
            <h1 className='text-3xl font-extralight mb-2'>20% Sell</h1>
            <h1 className='text-8xl'>Comfy Wooded Office-Desk</h1>
            <p className='py-3 max-w-xl mx-auto text-center text-neutral-950/60'>
              Wooden furnitures made of long lasting woods designed for people
              who loves tradition to last in a modern way and care.
            </p>
          </div>
          <div className='w-full flex'>
            <div className='flex-1 flex flex-col gap-7 justify-center items-center'>
              <p>
                lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam
              </p>
              <span>
                <button className='btn btn-secondary rounded-full'>
                  Shop Now
                </button>
              </span>
            </div>
            <div className='w-2xl mx-auto'>
              <img
                src={desk}
                alt='Desk'
                className='w-full rounded-lg object-cover'
              />
            </div>
            <div className='flex-1 p-4 flex items-center justify-center rotate-16 '>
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
                      borderRadius: '18px',
                      backgroundImage: `url(${slide.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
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
