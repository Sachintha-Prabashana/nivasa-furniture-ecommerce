import { ShoppingBag, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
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
  const addItem = useCartStore((state) => state.addItem);
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to the product page

    // Parse price to number (assuming format like "LKR 145,000")
    const priceNumber = parseInt(product.price.replace(/[^0-9]/g, '')) || 0;

    addItem({
      productId: String(product.id),
      name: product.title,
      quantity: 1,
      priceAtPurchase: priceNumber,
      image: product.image,
    });

    toast.success(`${product.title} added to cart`);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    handleAddToCart(e);
    navigate('/checkout');
  };

  return (
    <Link to={`/product/${product.id}`} className='group focus:outline-none outline-none'>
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

          {/* Action Buttons overlaying image */}
          <div className='absolute bottom-0 flex items- justify-end gap-3 opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 z-20 w-full '>
            <button
              onClick={handleBuyNow}
              className='w-11 h-11 bg-[#aa815b] rounded-full flex items-center justify-center shadow-lg transition-all duration-300 text-white hover:bg-[#2d2620] hover:scale-105'
              aria-label='Buy Now'
              title='Buy Now'
            >
              <CreditCard className='w-4 h-4' />
            </button>
            <button
              onClick={handleAddToCart}
              className='w-11 h-11 bg-[#4a4036] rounded-full flex items-center justify-center shadow-lg transition-all duration-300 text-white hover:bg-[#2d2620] hover:scale-105'
              aria-label='Add to cart'
              title='Add to cart'
            >
              <ShoppingBag className='w-4 h-4' />
            </button>
          </div>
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
