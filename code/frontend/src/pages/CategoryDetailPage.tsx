import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard, { ProductCardSkeleton } from '@/components/common/ProductCard';
import Button from '../components/ui/Button';
import { getCategoryBySlug } from '@/services/category.service';
import { getProductsByCategory } from '@/services/product.service';
import type { Category as DbCategory } from '@/types/category.types';
import type { Product as DbProduct } from '@/types/product.types';

function Category() {
  const { categoryId } = useParams(); // actually a slug now
  const [category, setCategory] = useState<DbCategory | null>(null);
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!categoryId) return;
      try {
        setLoading(true);
        const catData = await getCategoryBySlug(categoryId);
        if (catData) {
          const prodData = await getProductsByCategory(catData.id);
          setCategory(catData);
          setProducts(prodData);
        } else {
          setCategory(null);
          setProducts([]);
        }
      } catch (error) {
        console.error('Error fetching category data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [categoryId]);

  if (!loading && !category) {
    return <div className="w-full py-32 text-center text-red-500">Category not found.</div>;
  }

  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-12'>
        <h2
          className='text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-900 text-center mb-16'
          style={{ fontFamily: '"Inter", sans-serif' }}
        >
          {category ? category.name : 'Loading...'}
        </h2>
        <div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
          <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
            <Button linkPath="#" linkText='Show Filters' buttonCSS='w-full sm:w-auto' />
            <span className='text-xs sm:text-sm text-neutral-500 tracking-tight text-center sm:text-left'>
              Showing {products.length} results
            </span>
          </div>
          <div className='flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-3 sm:gap-4'>
            <span className='text-sm text-neutral-600 font-medium shrink-0'>
              Sort by:
            </span>
            <Button linkPath="#" linkText='Featured' buttonCSS='w-full sm:w-auto' />
          </div>
        </div>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 mt-10'>
          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          ) : products.length > 0 ? (
            products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={{
                  id: product.id,
                  title: product.name,
                  category: category?.name || 'Furniture',
                  price: `LKR ${product.price.toLocaleString()}`,
                  image: product.images[0] || 'https://via.placeholder.com/800'
                }} 
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">No products found in this category.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Category;
