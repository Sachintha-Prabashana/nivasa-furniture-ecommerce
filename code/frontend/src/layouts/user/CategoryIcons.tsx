const categories = [
  { id: 1, name: 'Sofas', image: '/images/category-icons/sofas.png' },
  { id: 2, name: 'Chairs', image: '/images/category-icons/chairs.png' },
  { id: 3, name: 'Beds', image: '/images/category-icons/beds.png' },
  { id: 4, name: 'Tables', image: '/images/category-icons/tables.png' },
  { id: 5, name: 'Storage', image: '/images/category-icons/storage.png' },
  { id: 6, name: 'Decor', image: '/images/category-icons/decor.png' },
];

function CategoryIcons() {
  return (
    <div className='w-full py-8 md:py-12 bg-white'>
      <div className='w-full overflow-x-auto hide-scrollbar pb-4'>
        <div className='flex items-center justify-center gap-6 md:gap-12 px-4 sm:px-8 lg:px-16 snap-x snap-mandatory w-max mx-auto'>
          {categories.map((category) => (
          <div
            key={category.id}
            className='flex flex-col items-center justify-center gap-4 cursor-pointer group shrink-0 snap-center'
          >
            <div className='w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-lg bg-neutral-100 flex items-center justify-center p-2 group-hover:bg-neutral-200 transition-colors duration-300'>
              <img
                src={category.image}
                alt={category.name}
                className='w-full h-full object-contain group-hover:scale-110 transition-transform duration-300'
                onError={(e) => {
                  // Fallback if image is missing
                  (e.target as HTMLImageElement).src =
                    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>';
                }}
              />
            </div>
            <span className='text-sm sm:text-base font-medium text-neutral-800 group-hover:text-black'>
              {category.name}
            </span>
          </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoryIcons;
