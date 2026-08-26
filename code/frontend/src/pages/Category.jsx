import ProductCard from '@/components/common/ProductCard';

const teakSofas = [
  {
    title: 'S-117',
    price: 'LKR 79,900',
    image:
      'https://ceylonfurniture.lk/cdn/shop/files/S-117_b6b906cc-b0a2-4e57-8f16-5fabb16a1bce.jpg?v=1785140983&width=1080',
  },
  {
    title: 'S-119',
    price: 'LKR 70,900',
    image:
      'https://ceylonfurniture.lk/cdn/shop/files/S-116.jpg?v=1781268650&width=1080',
  },
  {
    title: 'S-116',
    price: 'LKR 84,500',
    image:
      'https://ceylonfurniture.lk/cdn/shop/files/S-116_cadbc8d7-2427-4548-bdbc-7ef4c70cd8ea.jpg?v=1781268656&width=1080',
  },
  {
    title: 'S-115',
    price: 'LKR 65,000',
    image:
      'https://ceylonfurniture.lk/cdn/shop/files/S-115_9acaf74e-bf27-4609-88fd-4f5dcd14a744.jpg?v=1781268607&width=1080',
  },
  {
    title: 'S-114',
    price: 'LKR 92,000',
    image:
      'https://ceylonfurniture.lk/cdn/shop/files/S-114.jpg?v=1769852269&width=1080',
  },
  {
    title: 'S-111',
    price: 'LKR 115,000',
    image:
      'https://ceylonfurniture.lk/cdn/shop/files/S-111_d983f23b-315a-4799-884b-1399363d0c31.jpg?v=1769851228&width=1080',
  },
  {
    title: 'S-112',
    price: 'LKR 128,500',
    image:
      'https://ceylonfurniture.lk/cdn/shop/files/S-112_dff67a51-adcb-469a-b232-6e51bb0bf084.jpg?v=1769851268&width=1080',
  },
  {
    title: 'S-103',
    price: 'LKR 55,900',
    image:
      'https://ceylonfurniture.lk/cdn/shop/files/S-103.jpg?v=1747918121&width=1080',
  }
];

function Category() {
  return (
    <div className='w-full py-16 md:py-24 bg-white'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12'>
        <h2
          className='text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-900 text-center mb-16'
          style={{ fontFamily: '"Inter", sans-serif' }}
        >
          Teak Sofas
        </h2>
        <div className='flex flex-col md:flex-row md:items-center justify-between gap-6'>
          <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
            <button className='group relative overflow-hidden bg-[#4a4036] text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full text-xs sm:text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-[#2d2620] shadow-lg hover:shadow-xl text-center w-full sm:w-auto shrink-0'>
              <span className='relative z-10'>Show Filters</span>
              <div className='absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out'></div>
            </button>
            <span className='text-xs sm:text-sm text-neutral-500 tracking-tight text-center sm:text-left'>
              Showing 1-12 of 20 results
            </span>
          </div>
          <div className='flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-3 sm:gap-4'>
            <span className='text-sm text-neutral-600 font-medium shrink-0'>Sort by:</span>
            <button className='group relative overflow-hidden bg-[#4a4036] text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full text-xs sm:text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-[#2d2620] shadow-lg hover:shadow-xl w-full sm:w-auto text-center shrink-0'>
              <span className='relative z-10'>Featured</span>
              <div className='absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out'></div>
            </button>
          </div>
        </div>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 mt-10'>
          {teakSofas.map((sofa, index) => (
            <ProductCard key={index} product={sofa} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Category;
