import { useState } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: 'Bedroom', image: '/images/categories/1.png', link: '/categories/bedroom' },
  { id: 2, name: 'Diningroom', image: '/images/categories/2.png', link: '/categories/dining-room' },
  { id: 3, name: 'Kitchenroom', image: '/images/categories/3.png', link: '/categories/dining-storage' },
  { id: 4, name: 'Homeoffice', image: '/images/categories/4.png', link: '/categories/office-furniture' },
  { id: 5, name: 'Livingroom', image: '/images/categories/5.png', link: '/categories/living-room' },
  { id: 6, name: 'Bathroom', image: '/images/categories/6.png', link: '/categories/other-furniture' },
];

function CategoryIcons() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Default to Livingroom (id: 5) if nothing is hovered
  const activeId = hoveredId !== null ? hoveredId : 5;

  return (
    <div className='w-full pt-48 sm:pt-64 md:pt-60 pb-16 md:pb-24 bg-white flex justify-center'>
      <div className='w-full max-w-6xl px-4 sm:px-8'>
        {/* Grid Container */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-y-4 md:gap-y-0'>
          {categories.map((category, index) => {
            const isActive = activeId === category.id;

            return (
              <Link
                to={category.link}
                key={category.id}
                onMouseEnter={() => setHoveredId(category.id)}
                onMouseLeave={() => setHoveredId(null)}
                className='relative flex items-center justify-center py-16 sm:py-24 md:py-32 cursor-pointer overflow-hidden group'
              >
                {/* Floating PNG Image */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-500 pointer-events-none z-0 ${
                    isActive ? 'opacity-100 scale-110 -rotate-3' : 'opacity-0 scale-90 rotate-0'
                  }`}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className='w-[55%] h-[55%] object-contain mix-blend-multiply drop-shadow-2xl'
                  />
                </div>

                {/* Text */}
                <h3
                  className={`relative z-10 text-2xl sm:text-3xl font-semibold tracking-wide transition-all duration-300 ${
                    isActive ? 'text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] scale-110' : 'text-neutral-900'
                  }`}
                  style={{ fontFamily: '"Poppins", sans-serif' }}
                >
                  {category.name}
                </h3>

                {/* Vertical Divider for Col 1 and 2 (Only visible on desktop) */}
                {index % 3 !== 2 && (
                  <div className='hidden md:block absolute right-0 top-[15%] bottom-[15%] w-px bg-gray-200 pointer-events-none z-20'></div>
                )}

                {/* Horizontal Divider for Mobile */}
                {index !== categories.length - 1 && (
                  <div className='block md:hidden absolute bottom-0 left-[15%] right-[15%] h-px bg-gray-200 pointer-events-none z-20'></div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CategoryIcons;
