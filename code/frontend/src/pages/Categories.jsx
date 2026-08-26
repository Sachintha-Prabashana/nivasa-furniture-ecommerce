const categoriesData = [
  { name: 'Teak Sofas', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Teak_Sofas.png?v=1746159062&width=900' },
  { name: 'Sofa', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Sofa.png?v=1746151458&width=900' },
  { name: 'Living Room Furnitures', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Living_Room_Furnitures.png?v=1746150324&width=900' },
  { name: 'L-Shaped Sofas', image: 'https://ceylonfurniture.lk/cdn/shop/collections/L-_Shaped_Sofas.png?v=1746157883&width=900' },
  { name: 'Full Cushion Sofas', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Full_Cushion_Sofas.png?v=1746151067&width=900' },
  { name: 'Bedroom Furniture', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Bedroom_Furniture.png?v=1746159558&width=900' },
  { name: 'Beds', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Beds.png?v=1746152299&width=900' },
  { name: 'Kids Beds', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Kids_Beds.png?v=1746150078&width=900' },
  { name: 'Couch', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Couch.png?v=1746152778&width=900' },
  { name: 'Coffee & Side Tables', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Coffee_Table_Side_Tables.png?v=1746158557&width=900' },
  { name: 'Stools', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Stools.png?v=1746158832&width=900' },
  { name: 'TV Console', image: 'https://ceylonfurniture.lk/cdn/shop/collections/Entertainment_Units_97bc9432-333b-4251-bd30-4594419e242f.png?v=1746159311&width=900' }
];

function Categories() {
  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12'>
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
