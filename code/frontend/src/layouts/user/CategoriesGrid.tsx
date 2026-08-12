import { ArrowRight } from 'lucide-react';

function CategoriesGrid() {
  return (
    <div className='px-4 sm:px-8 lg:px-16 py-10'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-5'>
        {/* Left Column (Video) */}
        <div className='lg:col-span-5 relative rounded-2xl overflow-hidden bg-neutral-200 min-h-[400px] lg:min-h-[620px] group cursor-pointer'>
          <video
            className='absolute inset-0 w-full h-full object-cover'
            autoPlay
            muted
            loop
            playsInline
          >
            <source src='/images/categories/video.mp4' type='video/mp4' />
          </video>
          <div className='absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none'></div>
        </div>

        {/* Right Column (Images) */}
        <div className='lg:col-span-7 flex flex-col gap-5'>
          {/* Top Row - Sofas */}
          <div className='relative rounded-2xl overflow-hidden h-[300px] group cursor-pointer'>
            <img
              src='/images/categories/2.png'
              alt='Sofas'
              className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-80'></div>
            <div className='absolute bottom-6 left-6 text-white text-3xl md:text-4xl font-bold tracking-wide'>
              Sofas
            </div>
            <div className='absolute bottom-6 right-6 text-white opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300'>
              <ArrowRight className='w-6 h-6 md:w-8 md:h-8' />
            </div>
          </div>

          {/* Bottom Row - Coffee Tables & Couch */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 h-auto sm:h-[300px]'>
            {/* Coffee Tables */}
            <div className='relative rounded-2xl overflow-hidden h-[300px] sm:h-full group cursor-pointer bg-neutral-100'>
              <img
                src='/images/categories/3.png'
                alt='Coffee Tables'
                className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-80'></div>
              <div className='absolute bottom-6 left-6 text-white text-3xl font-bold tracking-wide'>
                Coffee Tables
              </div>
              <div className='absolute bottom-6 right-6 text-white opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300'>
                <ArrowRight className='w-6 h-6' />
              </div>
            </div>

            {/* Couch */}
            <div className='relative rounded-2xl overflow-hidden h-[300px] sm:h-full group cursor-pointer bg-neutral-200'>
              <img
                src='/images/categories/4.png'
                alt='Couch'
                className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-80'></div>
              <div className='absolute bottom-6 left-6 text-white text-3xl font-bold tracking-wide'>
                Couch
              </div>
              <div className='absolute bottom-6 right-6 text-white opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300'>
                <ArrowRight className='w-6 h-6' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoriesGrid;
