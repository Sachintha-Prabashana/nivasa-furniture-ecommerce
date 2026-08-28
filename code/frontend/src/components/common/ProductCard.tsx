import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface Product {
  id: string | number;
  title: string;
  category: string;
  price: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/1`} className='group'>
      <div className='bg-[#f7f7f7] rounded-2xl p-6 flex flex-col cursor-pointer group hover:shadow-md transition-all duration-300 h-96 sm:h-112 relative'>
        <h3
          className='text-base sm:text-lg font-medium text-neutral-800 tracking-tight leading-tight z-10'
          style={{ fontFamily: '"Poppins", sans-serif' }}
        >
          {product.title}
        </h3>

        <div className='flex-1 relative w-full my-6 flex items-center justify-center'>
          <img
            src={product.image}
            alt={product.title}
            className='absolute inset-0 w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500'
          />
        </div>
        <div className='flex justify-between items-end z-10'>
          <div className='flex flex-col'>
            <span className='text-sm text-neutral-400 font-light'>
              {product.category}
            </span>
            <span className='text-sm font-medium text-neutral-900 mt-1'>
              {product.price}
            </span>
          </div>

          {/* Add to Cart Button */}
          <button
            className='w-10 h-10 bg-black rounded-full flex items-center justify-center shadow-lg transition-all duration-300 text-white opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto hover:bg-neutral-800 hover:scale-105'
            aria-label='Add to cart'
          >
            <Plus className='w-5 h-5' />
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
