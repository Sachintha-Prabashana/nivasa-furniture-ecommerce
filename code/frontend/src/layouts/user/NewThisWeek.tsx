function NewThisWeek() {
  return (
    <div className='w-full px-4 sm:px-8 lg:px-16 pt-12 md:pt-20 lg:pt-0 pb-8 bg-white flex flex-col items-center text-center overflow-hidden'>
      {/* Text Content */}
      <div className='relative z-10 flex flex-col items-center'>
        <h2
          className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 mb-6'
          style={{ fontFamily: '"Inter", sans-serif' }}
        >
          It's all new,
          <br />
          It all arrived this week
        </h2>

        <p className='text-sm sm:text-base md:text-lg text-neutral-600 max-w-2xl mx-auto mb-10 leading-relaxed font-medium'>
          Furniture axe heirloom ethical man bun sustainable. Pickled normcore
          selvage, bespoke four dollar toast neutra chartreuse vinyl.
        </p>
      </div>

      {/* Image Pulled Up Under Text */}
      <div className='w-full max-w-6xl mx-auto relative z-0 -mt-16 sm:-mt-32 md:-mt-48 lg:-mt-64 pointer-events-none'>
        <img
          src='/images/newthisweek/1.png'
          alt='New Arrivals Furniture Set'
          className='w-full h-auto object-contain mix-blend-multiply'
        />
      </div>

      {/* Button at the bottom (pulled up) */}
      <button className='group relative overflow-hidden bg-[#4a4036] text-white px-10 py-4 rounded-full text-xs sm:text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-[#2d2620] shadow-xl hover:shadow-2xl pointer-events-auto -mt-8 sm:-mt-16 md:-mt-24 mb-16 z-10'>
        <span className='relative z-10'>Discover Our Shop</span>
        <div className='absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out'></div>
      </button>
    </div>
  );
}

export default NewThisWeek;
