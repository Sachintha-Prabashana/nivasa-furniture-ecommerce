import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';

const products = [
  {
    id: 1,
    title: 'THE COZYNEST SOFA',
    price: '$799.00',
    rating: '4.8 (300 Review)',
    image: '/images/hero/slides/sm/chair1.png', // Placeholder, user will replace
  },
  {
    id: 2,
    title: 'VEROLIVING COFFEE TABLE',
    price: '$349.00',
    rating: '4.8 (300 Review)',
    image: '/images/hero/slides/sm/chair2.png', // Placeholder
  },
  {
    id: 3,
    title: 'ELMORA MODERN DESK',
    price: '$599.00',
    rating: '4.8 (300 Review)',
    image: '/images/hero/slides/sm/chair1.png', // Placeholder
  },
  {
    id: 4,
    title: 'CLASSIC LOUNGE CHAIR',
    price: '$459.00',
    rating: '4.8 (300 Review)',
    image: '/images/hero/slides/sm/chair1.png', // Placeholder
  },
];

function NewArrivals() {
  return (
    <div className='w-full py-16 px-4 sm:px-8 lg:px-16'>
      <div className='flex flex-col items-center justify-center text-center mb-12'>
        <h2 className='text-3xl md:text-5xl font-bold tracking-wide uppercase mb-4'>
          New Arrivals
        </h2>
        <p className='text-neutral-500 max-w-2xl text-sm md:text-base'>
          We Source Only The Finest Materials And Work With Skilled Artisans To
          Craft Pieces That Stand The Test Of Time.
        </p>
      </div>

      {/* Horizontal Carousel */}
      <div className='relative w-full'>
        <div className='flex gap-6 overflow-x-auto pb-8 items-end w-full snap-x snap-mandatory hide-scrollbar'>
          {products.map((item, index) => (
            <div
              key={item.id}
              className={`flex flex-col shrink-0 snap-center group cursor-pointer min-w-0 ${
                index === 1
                  ? 'w-[80vw] sm:w-[350px] md:w-[420px]'
                  : 'w-[75vw] sm:w-[300px] md:w-[340px]'
              }`}
            >
              {/* Image Block */}
              <div className='relative w-full aspect-square bg-[#f6f5f3] rounded-lg mb-4 flex items-center justify-center p-8'>
                <img
                  src={item.image}
                  alt={item.title}
                  className='w-full h-full object-contain group-hover:scale-105 transition-transform duration-500'
                />
                {/* Add to Cart Button */}
                <button className='absolute bottom-4 right-4 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-neutral-800 transition-colors shadow-lg'>
                  <Plus className='w-5 h-5' />
                </button>
              </div>

              {/* Product Details */}
              <div className='flex flex-col px-1'>
                <div className='flex justify-between items-start mb-1'>
                  <h3 className='font-bold text-sm md:text-base tracking-wide uppercase'>
                    {item.title}
                  </h3>
                  <span className='font-bold text-sm md:text-base'>
                    {item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Controls */}
      <div className='flex justify-center items-center gap-4 mt-4'>
        <button className='w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors'>
          <ArrowLeft className='w-4 h-4' />
        </button>
        <button className='w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors'>
          <ArrowRight className='w-4 h-4' />
        </button>
      </div>
    </div>
  );
}

export default NewArrivals;
