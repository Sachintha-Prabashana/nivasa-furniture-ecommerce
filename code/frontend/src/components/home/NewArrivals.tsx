import { useState, useEffect, useRef } from 'react';

import ProductCard, { ProductCardSkeleton } from '@/components/common/ProductCard';
import { getNewArrivalProducts } from '@/services/product.service';
import type { Product as DbProduct } from '@/types/product.types';

function NewArrivals() {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getNewArrivalProducts();
        setProducts(data);
      } catch (error) {
        console.error('Failed to load new arrivals:', error);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  /* Scroll helper – temporarily commented out along with navigation buttons
  const scroll = (direction: 'left' | 'right') => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild?.clientWidth ?? 300;
    const gap = 24;
    container.scrollBy({
      left: direction === 'right' ? cardWidth + gap : -(cardWidth + gap),
      behavior: 'smooth',
    });
  };
  */

  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-12'>

        {/* Header */}
        <div className='flex justify-between items-end mb-8 md:mb-12'>
          <h2
            className='text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-900'
            style={{ fontFamily: '"Inter", sans-serif' }}
          >
            New Arrivals
          </h2>

          {/* Navigation Buttons Temporarily Commented Out
          <div className='flex items-center gap-2 sm:gap-4 pb-2'>
            <button
              onClick={() => scroll('left')}
              className='w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors cursor-pointer'
              aria-label='Scroll left'
            >
              <ArrowLeft className='w-5 h-5 text-neutral-600' />
            </button>
            <button
              onClick={() => scroll('right')}
              className='w-10 h-10 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors cursor-pointer'
              aria-label='Scroll right'
            >
              <ArrowRight className='w-5 h-5 text-neutral-600' />
            </button>
          </div>
          */}
        </div>

        {/* Scroll Track */}
        <div
          ref={scrollRef}
          className='flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        >
          {loading
            ? Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className='snap-start shrink-0 w-[80vw] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]'
                >
                  <ProductCardSkeleton />
                </div>
              ))
            : products.length > 0
            ? products.map((product) => (
                <div
                  key={product.id}
                  className='snap-start shrink-0 w-[80vw] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]'
                >
                  <ProductCard
                    product={{
                      id: product.id,
                      title: product.name,
                      category: product.categoryId || 'Furniture',
                      price: `LKR ${product.price.toLocaleString()}`,
                      image: product.images[0],
                    }}
                  />
                </div>
              ))
            : (
                <div className='w-full text-center py-12 text-gray-500'>
                  No new arrivals found.
                </div>
              )}
        </div>

      </div>
    </div>
  );
}

export default NewArrivals;
