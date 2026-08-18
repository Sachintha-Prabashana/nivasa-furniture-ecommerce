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

        <h2 
          className='text-3xl sm:text-4xl md:text-5xl lg:text-[4rem] xl:text-[5rem] leading-[1.3] sm:leading-[1.3] md:leading-[1.3] lg:leading-[1.3] max-w-[1200px] mx-auto text-neutral-900 font-light'
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          We are crafting amazing{' '}
          <span className='inline-flex align-middle mx-1 sm:mx-2 -mt-1 sm:-mt-2'>
            <img
              src='/images/why-us/text/1.png'
              alt='Chair 1'
              className='h-10 sm:h-12 md:h-16 lg:h-20 w-auto object-contain mix-blend-multiply'
            />
          </span>{' '}
          product that{' '}
          <span className='inline-flex align-middle mx-1 sm:mx-2 -mt-1 sm:-mt-2'>
            <img
              src='/images/why-us/text/2.png'
              alt='Chair 2'
              className='h-10 sm:h-12 md:h-16 lg:h-20 w-auto object-contain mix-blend-multiply'
            />
          </span>{' '}
          delight, constantly uplift the home, office{' '}
          <span className='inline-flex align-middle mx-1 sm:mx-2 -mt-1 sm:-mt-2'>
            <img
              src='/images/why-us/text/3.png'
              alt='Chair 3'
              className='h-10 sm:h-12 md:h-16 lg:h-20 w-auto object-contain mix-blend-multiply'
            />
          </span>{' '}
          environment
        </h2>
      </div>

    </div>
  );
}

export default WhyUs;
