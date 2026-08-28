const categoriesData = [
  { name: 'Teak Sofas', image: '/images/categories/teak-sofas.png' },
  { name: 'Sofa', image: '/images/categories/sofa.png' },
  { name: 'Living Room Furnitures', image: '/images/categories/living-room-furnitures.png' },
  { name: 'L-Shaped Sofas', image: '/images/categories/l-shaped-sofas.png' },
  { name: 'Full Cushion Sofas', image: '/images/categories/full-cushion-sofas.png' },
  { name: 'Bedroom Furniture', image: '/images/categories/bedroom-furniture.png' },
  { name: 'Beds', image: '/images/categories/beds.png' },
  { name: 'Kids Beds', image: '/images/categories/bedroom.png' },
  { name: 'Couch', image: '/images/categories/sofa.png' },
  { name: 'Coffee & Side Tables', image: '/images/categories/tables.png' },
  { name: 'Stools', image: '/images/categories/chairs.png' },
  { name: 'TV Console', image: '/images/categories/tv-console.png' }
];

function Categories() {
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
          {categoriesData.map((category, index) => (
            <div key={index} className='flex flex-col cursor-pointer group'>
              <div className='rounded-2xl overflow-hidden flex items-center justify-center h-56 sm:h-72 w-full transition-shadow duration-300 group-hover:shadow-md'>
                <img
                  src={category.image}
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Categories;
