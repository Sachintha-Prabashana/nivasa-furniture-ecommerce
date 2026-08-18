import { ArrowLeft, ArrowRight } from 'lucide-react';

const products = [
  { id: 1, title: 'WalnutGrace Chair', category: 'Chair', price: 'LKR 145,000', image: '/images/new-arrivals/1.png' },
  { id: 2, title: 'Minimalist Luxe Storage Buffet', category: 'Table', price: 'LKR 295,000', image: '/images/new-arrivals/2.png' },
  { id: 3, title: 'Classic Harmony Sideboard', category: 'Table', price: 'LKR 115,000', image: '/images/new-arrivals/3.png' },
  { id: 4, title: 'ChicHaven Couch', category: 'Chair', price: 'LKR 154,000', image: '/images/new-arrivals/4.png' },
  { id: 5, title: 'Relaxation Lounge Chair', category: 'Chair', price: 'LKR 185,000', image: '/images/new-arrivals/5.png' },
  { id: 6, title: 'Vertex Premium Patio Chair', category: 'Chair', price: 'LKR 125,000', image: '/images/new-arrivals/6.png' },
  { id: 7, title: 'Nebula Cozy Family Sofa', category: 'Sofa', price: 'LKR 345,000', image: '/images/new-arrivals/7.png' },
  { id: 8, title: 'Luna Luxury Leather Couch', category: 'Sofa', price: 'LKR 415,000', image: '/images/new-arrivals/8.png' },
];

function NewArrivals() {
  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12'>
        
        {/* Header section */}
        <div className='flex justify-between items-end mb-8 md:mb-12'>
          <h2 
            className='text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-neutral-900'
            style={{ fontFamily: '"Poppins", sans-serif' }}
          >
            Interiors by Nivasa.
          </h2>
          <div className='flex items-center gap-2 sm:gap-4 pb-2'>
            <button className='w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors'>
              <ArrowLeft className='w-5 h-5 text-neutral-600' />
            </button>
            <button className='w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors'>
              <ArrowRight className='w-5 h-5 text-neutral-600' />
            </button>
          </div>
        </div>

        {/* Grid section */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'>
          {products.map((product) => (
            <div 
              key={product.id} 
              className='bg-[#f7f7f7] rounded-2xl p-6 flex flex-col cursor-pointer group hover:shadow-md transition-all duration-300 h-[24rem] sm:h-[28rem]'
            >
              <h3 
                className='text-base sm:text-lg font-medium text-neutral-800 tracking-tight leading-tight'
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                {product.title}
              </h3>
              
              <div className='flex-1 relative w-full my-6 flex items-center justify-center'>
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className='absolute inset-0 w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500' 
                />
              </div>

              <div className='flex justify-between items-end'>
                <span className='text-sm text-neutral-400 font-light'>{product.category}</span>
                <span className='text-sm font-medium text-neutral-900'>{product.price}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default NewArrivals;
