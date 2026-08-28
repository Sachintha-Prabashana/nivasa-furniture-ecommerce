import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../stores/cart.store';
import { toast } from 'sonner';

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
  const addItem = useCartStore(state => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to the product page
    
    // Parse price to number (assuming format like "LKR 145,000")
    const priceNumber = parseInt(product.price.replace(/[^0-9]/g, '')) || 0;

    addItem({
      productId: String(product.id),
      name: product.title,
      quantity: 1,
      priceAtPurchase: priceNumber,
      image: product.image
    });

    toast.success(`${product.title} added to cart`);
  };

  return (
    <Link to={`/product/${product.id}`} className='group'>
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
            onClick={handleAddToCart}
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

export function ProductCardSkeleton() {
  return (
    <div className='bg-[#f7f7f7] rounded-2xl p-6 flex flex-col h-96 sm:h-112 relative'>
      <div className='skeleton h-5 w-3/4 bg-neutral-200/60 mb-2'></div>
      <div className='skeleton h-5 w-1/2 bg-neutral-200/60'></div>
      
      <div className='flex-1 relative w-full my-6'>
        <div className='skeleton absolute inset-0 w-full h-full bg-neutral-200/60 rounded-xl'></div>
      </div>
      
      <div className='flex justify-between items-end z-10'>
        <div className='flex flex-col gap-2 w-1/2'>
          <div className='skeleton h-3 w-1/2 bg-neutral-200/60'></div>
          <div className='skeleton h-4 w-3/4 bg-neutral-200/60'></div>
        </div>
        <div className='skeleton w-10 h-10 rounded-full bg-neutral-200/60'></div>
      </div>
    </div>
  );
}

export default ProductCard;
