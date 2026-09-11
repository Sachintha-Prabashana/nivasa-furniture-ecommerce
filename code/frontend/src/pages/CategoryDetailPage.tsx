import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard, { ProductCardSkeleton } from '@/components/common/ProductCard';
import { getCategoryBySlug } from '@/services/category.service';
import { getProductsByCategory } from '@/services/product.service';
import type { Category as DbCategory } from '@/types/category.types';
import type { Product as DbProduct } from '@/types/product.types';

function Category() {
  const { categoryId } = useParams(); // actually a slug now
  const [category, setCategory] = useState<DbCategory | null>(null);
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter & Sort States
  const [sortBy, setSortBy] = useState('featured');
  const [priceFilter, setPriceFilter] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);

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

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Price Filter
    if (priceFilter === 'under-50k') result = result.filter(p => p.price < 50000);
    else if (priceFilter === '50k-100k') result = result.filter(p => p.price >= 50000 && p.price <= 100000);
    else if (priceFilter === 'over-100k') result = result.filter(p => p.price > 100000);

    // In Stock Filter
    if (inStockOnly) result = result.filter(p => p.stockCount > 0);

    // Sort
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);

    return result;
  }, [products, sortBy, priceFilter, inStockOnly]);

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
          {loading ? (
            <div className="h-12 md:h-16 w-64 md:w-96 bg-base-200 animate-pulse mx-auto rounded-xl"></div>
          ) : (
            category?.name || 'Category'
          )}
        </h2>
        
        {/* Filters & Sorting Bar */}
        <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 bg-neutral-50 p-4 rounded-xl border border-neutral-200'>
          
          <div className='flex flex-col sm:flex-row sm:items-center gap-4 flex-wrap'>
            <div className="flex items-center gap-2">
              <span className='text-sm text-neutral-600 font-medium'>Price:</span>
              <select 
                className="select select-bordered select-sm bg-white"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
              >
                <option value="all">All Prices</option>
                <option value="under-50k">Under LKR 50,000</option>
                <option value="50k-100k">LKR 50,000 - LKR 100,000</option>
                <option value="over-100k">Over LKR 100,000</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <label className="label cursor-pointer gap-2 p-0">
                <input 
                  type="checkbox" 
                  className="checkbox checkbox-sm" 
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                />
                <span className="label-text text-sm font-medium text-neutral-600">In Stock Only</span>
              </label>
            </div>
          </div>

          <div className='flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-3 sm:gap-4'>
            <span className='text-sm text-neutral-600 font-medium shrink-0'>
              Sort by:
            </span>
            <select 
              className="select select-bordered select-sm bg-white"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            
            <span className='text-xs sm:text-sm text-neutral-500 tracking-tight ml-2 border-l border-neutral-300 pl-4'>
              Showing {filteredProducts.length} results
            </span>
          </div>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12'>
          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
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
            <div className="col-span-full text-center py-12 text-gray-500">
              No products found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Category;
