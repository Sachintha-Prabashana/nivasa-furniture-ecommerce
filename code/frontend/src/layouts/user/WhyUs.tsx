function WhyUs() {
  return (
    <div className='w-full flex flex-col items-center text-center'>
      
      {/* Full Width Hero Image Section */}
      <div className='w-full h-[50vh] sm:h-[60vh] md:h-[75vh] mb-16 sm:mb-20 md:mb-24 bg-neutral-100 relative overflow-hidden'>
        <img 
          src='/images/why-us/1.png' 
          alt='Why Us Full Width' 
          className='w-full h-full object-cover object-center'
        />
      </div>

      <div className='w-full px-4 sm:px-8 lg:px-16 flex flex-col items-center pb-24'>
        <div className='border border-neutral-300 rounded-full px-6 py-2 mb-8 md:mb-12'>
          <span className='text-xs sm:text-sm font-bold tracking-widest uppercase'>
            Why From Us?
          </span>
        </div>

        <h2 
          className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.6] sm:leading-[1.6] md:leading-[1.6] lg:leading-[1.8] max-w-[1200px] mx-auto text-neutral-900 font-light'
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          We are crafting amazing{' '}
          <span className='inline-block align-middle mx-2 sm:mx-4 w-12 h-16 sm:w-16 sm:h-24 md:w-20 md:h-28 lg:w-24 lg:h-32 bg-transparent -mt-2 sm:-mt-4'>
            <img
              src='/images/why-us/2.png'
              alt='Chair 1'
              className='w-full h-full object-contain mix-blend-multiply'
            />
          </span>{' '}
          product that{' '}
          <span className='inline-block align-middle mx-2 sm:mx-4 w-12 h-16 sm:w-16 sm:h-24 md:w-20 md:h-28 lg:w-24 lg:h-32 bg-transparent -mt-2 sm:-mt-4'>
            <img
              src='/images/why-us/3.png'
              alt='Chair 2'
              className='w-full h-full object-contain mix-blend-multiply'
            />
          </span>{' '}
          delight, constantly uplift the home, office{' '}
          <span className='inline-block align-middle mx-2 sm:mx-4 w-12 h-16 sm:w-16 sm:h-24 md:w-20 md:h-28 lg:w-24 lg:h-32 bg-transparent -mt-2 sm:-mt-4'>
            <img
              src='/images/why-us/4.png'
              alt='Chair 3'
              className='w-full h-full object-contain mix-blend-multiply'
            />
          </span>{' '}
          environment
        </h2>
      </div>

    </div>
  );
}

export default WhyUs;
