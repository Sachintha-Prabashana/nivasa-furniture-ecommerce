import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProductCard from '@/components/common/ProductCard';

const collections = [
  { id: 1, title: 'The Cozynest Sofa', category: 'Sofa', price: 'LKR 79,900', image: '/images/fav-collection/1.png' },
  { id: 2, title: 'Veroliving Coffee Table', category: 'Table', price: 'LKR 34,900', image: '/images/fav-collection/2.png' },
  { id: 3, title: 'Elmora Modern Desk', category: 'Desk', price: 'LKR 59,900', image: '/images/fav-collection/3.png' },
  { id: 4, title: 'Classic Lounge Chair', category: 'Chair', price: 'LKR 45,900', image: '/images/fav-collection/4.png' },
];

function FavCollection() {
  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12'>
        
        {/* Header section */}
        <div className='flex justify-between items-end mb-8 md:mb-12'>
          <h2 
            className='text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-neutral-900'
            style={{ fontFamily: '"Poppins", sans-serif' }}
          >
            Our Favourite Collection.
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
          {collections.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default FavCollection;
