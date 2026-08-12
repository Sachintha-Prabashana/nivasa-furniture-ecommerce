function WhyUs() {
  return (
    <div className='w-full px-4 sm:px-8 lg:px-16 flex flex-col items-center text-center'>
      <div className='border border-neutral-300 rounded-full px-6 py-2 mb-8 md:mb-12'>
        <span className='text-xs sm:text-sm font-bold tracking-widest uppercase'>
          Why From Us?
        </span>
      </div>

      <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.4] sm:leading-[1.4] md:leading-[1.4] lg:leading-[1.5] max-w-5xl mx-auto text-neutral-900'>
        We are crafting amazing{' '}
        <span className='inline-block align-middle mx-2 sm:mx-3 w-14 h-10 sm:w-20 sm:h-14 md:w-24 md:h-16 lg:w-32 lg:h-20 bg-transparent -mt-1 sm:-mt-2'>
          <img
            src='/images/hero/slides/sm/chair1.png'
            alt='Chair placeholder'
            className='w-full h-full object-contain drop-shadow-md'
          />
        </span>{' '}
        product that{' '}
        <span className='inline-block align-middle mx-2 sm:mx-3 w-14 h-10 sm:w-20 sm:h-14 md:w-24 md:h-16 lg:w-32 lg:h-20 bg-transparent -mt-1 sm:-mt-2'>
          <img
            src='/images/hero/slides/sm/chair2.png'
            alt='Sofa placeholder'
            className='w-full h-full object-contain drop-shadow-md'
          />
        </span>{' '}
        delight, constantly uplift the home, office{' '}
        <span className='inline-block align-middle mx-2 sm:mx-3 w-14 h-10 sm:w-20 sm:h-14 md:w-24 md:h-16 lg:w-32 lg:h-20 bg-transparent -mt-1 sm:-mt-2'>
          <img
            src='/images/hero/slides/sm/chair3.png'
            alt='Red Chair placeholder'
            className='w-full h-full object-contain drop-shadow-md'
          />
        </span>{' '}
        environment
      </h2>
    </div>
  );
}

export default WhyUs;
