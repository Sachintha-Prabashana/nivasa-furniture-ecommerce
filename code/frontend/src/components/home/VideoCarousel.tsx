import { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const videos = [
  { id: 1, url: '/videos/demo1.mp4' },
  { id: 2, url: '/videos/demo2.mp4' },
  { id: 3, url: '/videos/demo3.mp4' },
  { id: 4, url: '/videos/demo1.mp4' },
  { id: 5, url: '/videos/demo2.mp4' },
  { id: 6, url: '/videos/demo3.mp4' },
  { id: 7, url: '/videos/demo1.mp4' },
  { id: 8, url: '/videos/demo2.mp4' },
  { id: 9, url: '/videos/demo3.mp4' },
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
    <div className='relative w-full h-full rounded-2xl md:rounded-4xl overflow-hidden bg-neutral-900 group aspect-[4/5]'>
      <video
        ref={videoRef}
        src={url}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        className='w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105'
      />
      
      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className='absolute top-4 right-4 sm:top-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors z-10 cursor-pointer'
      >
        {isMuted ? <VolumeX className='w-4 h-4 sm:w-5 sm:h-5' /> : <Volume2 className='w-4 h-4 sm:w-5 sm:h-5' />}
      </button>
    </div>
  );
}

function VideoCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // const _scroll = (direction: 'left' | 'right') => {
  //   const container = scrollRef.current;
  //   if (!container) return;
  //   const cardWidth = container.firstElementChild?.clientWidth ?? 300;
  //   const gap = 24; // 1.5rem (gap-6)
  //   container.scrollBy({
  //     left: direction === 'right' ? cardWidth + gap : -(cardWidth + gap),
  //     behavior: 'smooth',
  //   });
  // };

  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-12'>
        
        {/* Header */}
        <div className='flex justify-between items-end mb-8 md:mb-12'>
          <h2
            className='text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-900'
            style={{ fontFamily: '"Inter", sans-serif' }}
          >
            Featured Videos
          </h2>

          {/* Navigation Buttons Temporarily Commented Out
          <div className='flex items-center gap-2 sm:gap-4 pb-2'>
            <button
              onClick={() => scroll('left')}
              className='w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors cursor-pointer'
              aria-label='Scroll left'
            >
              <ArrowLeft className='w-5 h-5 text-neutral-600' />
            </button>
            <button
              onClick={() => scroll('right')}
              className='w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors cursor-pointer'
              aria-label='Scroll right'
            >
              <ArrowRight className='w-5 h-5 text-neutral-600' />
            </button>
          </div>
          */}
        </div>

        {/* Scroll Track */}
        <div
          ref={scrollRef}
          className='flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        >
          {videos.map((video) => (
            <div
              key={video.id}
              className='snap-start shrink-0 w-[80vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]'
            >
              <VideoCard url={video.url} />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default VideoCarousel;
