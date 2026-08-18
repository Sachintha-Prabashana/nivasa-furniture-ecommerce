import { useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation } from 'swiper/modules';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import { Volume2, VolumeX } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';

const videos = [
  { id: 1, url: '/videos/hero-vid-1.mp4' },
  { id: 2, url: '/videos/hero-vid-1.mp4' },
  { id: 3, url: '/videos/hero-vid-1.mp4' },
  { id: 4, url: '/videos/hero-vid-1.mp4' },
  { id: 5, url: '/videos/hero-vid-1.mp4' },
  { id: 6, url: '/videos/hero-vid-1.mp4' },
  { id: 7, url: '/videos/hero-vid-1.mp4' },
  { id: 8, url: '/videos/hero-vid-1.mp4' },
  { id: 9, url: '/videos/hero-vid-1.mp4' },
  { id: 10, url: '/videos/hero-vid-1.mp4' },
];

function VideoCard({ url }: { url: string }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className='relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-neutral-900'>
      <video
        ref={videoRef}
        src={url}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        className='w-full h-full object-cover'
      />
      
      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className='absolute top-4 right-4 sm:top-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors z-10'
      >
        {isMuted ? <VolumeX className='w-4 h-4 sm:w-5 sm:h-5' /> : <Volume2 className='w-4 h-4 sm:w-5 sm:h-5' />}
      </button>
    </div>
  );
}

function VideoCarousel() {
  return (
    <div className='w-full py-16 md:py-24 bg-white overflow-hidden relative'>
      <div className='max-w-[1800px] mx-auto'>
        
        <div className='relative group'>
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 150,
              modifier: 1.2,
              slideShadows: false,
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            modules={[EffectCoverflow, Navigation]}
            className='w-full !py-8'
          >
            {videos.map((video) => (
              <SwiperSlide key={video.id} className='!w-[280px] sm:!w-[340px] md:!w-[420px] lg:!w-[480px] !h-[420px] sm:!h-[500px] md:!h-[600px] lg:!h-[700px]'>
                {({ isActive }) => (
                  <div className={`w-full h-full transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                    <VideoCard url={video.url} />
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className='swiper-button-prev-custom absolute left-4 sm:left-8 lg:left-24 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-black/40 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer hidden md:flex'>
            <FaChevronLeft className='w-3 h-3 sm:w-4 sm:h-4 -ml-1' />
          </button>
          
          <button className='swiper-button-next-custom absolute right-4 sm:right-8 lg:right-24 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-black/40 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/60 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer hidden md:flex'>
            <FaChevronRight className='w-3 h-3 sm:w-4 sm:h-4 -mr-1' />
          </button>
        </div>

      </div>
    </div>
  );
}

export default VideoCarousel;
