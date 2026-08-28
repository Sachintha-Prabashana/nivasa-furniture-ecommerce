import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProductCard from '@/components/common/ProductCard';

const products = [
  {
    id: 1,
    title: 'WalnutGrace Chair',
    category: 'Chair',
    price: 'LKR 145,000',
    image: '/images/new-arrivals/1.png',
  },
  {
    id: 2,
    title: 'Minimalist Luxe Storage Buffet',
    category: 'Table',
    price: 'LKR 295,000',
    image: '/images/new-arrivals/2.png',
  },
  {
    id: 3,
    title: 'Classic Harmony Sideboard',
    category: 'Table',
    price: 'LKR 115,000',
    image: '/images/new-arrivals/3.png',
  },
  {
    id: 4,
    title: 'ChicHaven Couch',
    category: 'Chair',
    price: 'LKR 154,000',
    image: '/images/new-arrivals/4.png',
  },
  {
    id: 5,
    title: 'Relaxation Lounge Chair',
    category: 'Chair',
    price: 'LKR 185,000',
    image: '/images/new-arrivals/5.png',
  },
  {
    id: 6,
    title: 'Vertex Premium Patio Chair',
    category: 'Chair',
    price: 'LKR 125,000',
    image: '/images/new-arrivals/6.png',
  },
  {
    id: 7,
    title: 'Nebula Cozy Family Sofa',
    category: 'Sofa',
    price: 'LKR 345,000',
    image: '/images/new-arrivals/7.png',
  },
  {
    id: 8,
    title: 'Luna Luxury Leather Couch',
    category: 'Sofa',
    price: 'LKR 415,000',
    image: '/images/new-arrivals/8.png',
  },
];

function NewArrivals() {
  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-12'>
        {/* Header section */}
        <div className='flex justify-between items-end mb-8 md:mb-12'>
          <h2
            className='text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-900'
            style={{ fontFamily: '"Inter", sans-serif' }}
          >
            New Arrivals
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
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewArrivals;
