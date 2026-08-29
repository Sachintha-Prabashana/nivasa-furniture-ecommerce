import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProductCard, { ProductCardSkeleton } from '@/components/common/ProductCard';
import { getNewArrivalProducts } from '@/services/product.service';
import type { Product as DbProduct } from '@/types/product.types';

function NewArrivals() {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);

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

        </div>

        {/* Grid section */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'>
          {loading ? (
            Array.from({ length: 8 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))
          ) : products.length > 0 ? (
            products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={{
                  id: product.id,
                  title: product.name,
                  category: product.categoryId || 'Furniture',
                  price: `LKR ${product.price.toLocaleString()}`,
                  image: product.images[0]
                }} 
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">No new arrivals found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewArrivals;
