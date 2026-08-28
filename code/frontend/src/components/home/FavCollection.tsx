import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProductCard, { ProductCardSkeleton } from '@/components/common/ProductCard';
import { getFavProducts } from '@/services/product.service';
import type { Product as DbProduct } from '@/types/product.types';

function FavCollection() {
  const [collections, setCollections] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getFavProducts();
        setCollections(data);
      } catch (error) {
        console.error('Failed to load fav products:', error);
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
          {loading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))
          ) : collections.length > 0 ? (
            collections.map((product) => (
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
            <div className="col-span-full text-center py-12 text-gray-500">No favourite collections found.</div>
          )}
        </div>

      </div>
    </div>
  );
}

export default FavCollection;
