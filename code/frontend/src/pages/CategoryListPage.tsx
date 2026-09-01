import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllCategoryDocs } from '@/services/category.service';
import type { Category } from '@/types/category.types';

function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        // Fetch the top 12 categories (they are ordered by sortOrder)
        const docs = await getAllCategoryDocs(12);
        setCategories(docs);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-12'>
        <h2
          className='text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-900 text-center mb-16'
          style={{ fontFamily: '"Inter", sans-serif' }}
        >
          Categories
        </h2>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12'>
          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className='flex flex-col gap-4 w-full'>
                <div className="skeleton h-56 sm:h-72 w-full rounded-2xl"></div>
                <div className="skeleton h-6 w-3/4"></div>
              </div>
            ))
          ) : categories.length > 0 ? (
            categories.map((category) => (
              <Link to={`/categories/${category.slug}`} key={category.id} className='flex flex-col cursor-pointer group'>
                <div className='rounded-2xl overflow-hidden flex items-center justify-center h-56 sm:h-72 w-full transition-shadow duration-300 group-hover:shadow-md bg-neutral-100'>
                  <img
                    src={category.imageUrl || 'https://via.placeholder.com/800'}
                    alt={category.name}
                    className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                </div>
                <h3
                  className='text-center text-base sm:text-lg font-medium text-neutral-900 mt-5 tracking-tight'
                  style={{ fontFamily: '"Inter", sans-serif' }}
                >
                  {category.name}
                </h3>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">No categories found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Categories;
