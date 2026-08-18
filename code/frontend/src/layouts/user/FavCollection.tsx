import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';

const collections = [
  {
    id: 1,
    title: 'THE COZYNEST SOFA',
    price: 'LKR 79,900',
    image: '/images/hero/slides/sm/chair1.png',
  },
  {
    id: 2,
    title: 'VEROLIVING COFFEE TABLE',
    price: 'LKR 34,900',
    image: '/images/hero/slides/sm/chair1.png',
  },
  {
    id: 3,
    title: 'ELMORA MODERN DESK',
    price: 'LKR 59,900',
    image: '/images/hero/slides/sm/chair1.png',
  },
  {
    id: 4,
    title: 'CLASSIC LOUNGE CHAIR',
    price: 'LKR 45,900',
    image: '/images/hero/slides/sm/chair1.png',
  },
];

function FavCollection() {
  return (
    <div className='px-4 sm:px-8 lg:px-16 py-10'>
      <div className='flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-0'>
        <div className='max-w-xl text-center md:text-left'>
          <h2 className='text-3xl md:text-5xl font-bold tracking-wide uppercase mb-4'>
            Our Favourite <br className='hidden md:block' /> Collection
          </h2>
          <p className='mt-2 text-neutral-950/70 text-sm sm:text-base'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
          </p>
        </div>
        <div className='grow md:ml-10 rounded-lg p-0 md:p-5 w-full md:w-auto'>
          <div className='flex gap-3 flex-wrap justify-center md:justify-end'>
            <button className='bg-neutral-950 text-white px-4 py-2 text-sm rounded-full'>
              Desk
            </button>
            <button className='bg-neutral-100 text-neutral-950 px-4 py-2 text-sm rounded-full border'>
              Chair
            </button>
            <button className='bg-neutral-100 text-neutral-950 px-4 py-2 text-sm rounded-full border'>
              Sofa
            </button>
            <button className='bg-neutral-100 text-neutral-950 px-4 py-2 text-sm rounded-full border'>
              Bed
            </button>
          </div>
          <div className='mt-5 flex gap-5 justify-center md:justify-end'>
            <button className='btn'>
              <ArrowLeft />
            </button>
            <button className='btn'>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <div className='mt-15 w-full '>
        <div className='flex gap-6 overflow-x-auto pb-8 items-end w-full snap-x snap-mandatory hide-scrollbar'>
          {collections.map((item) => (
            <div
              key={item.id}
              className='flex flex-col shrink-0 snap-center group cursor-pointer min-w-0 w-[75vw] sm:w-[300px] md:w-[350px]'
            >
              {/* Image Block */}
              <div className='relative w-full aspect-square bg-[#f6f5f3] rounded-lg mb-4 flex items-center justify-center p-8'>
                <img
                  src={item.image}
                  className='w-full h-full object-contain group-hover:scale-105 transition-transform duration-500'
                  alt={item.title}
                />
                {/* Floating Add to Cart Button */}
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
    </div>
  );
}

export default FavCollection;
