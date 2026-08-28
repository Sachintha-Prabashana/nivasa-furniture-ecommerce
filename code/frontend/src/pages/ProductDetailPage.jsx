import { ShoppingBag, LinkIcon } from 'lucide-react';
import {
  FaFacebookF,
  FaXTwitter,
  FaPinterestP,
  FaWhatsapp,
  FaEnvelope,
} from 'react-icons/fa6';
import FAQ from '@/components/home/FAQ';
import { Link, useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { useCartStore } from '../stores/cart.store';
import { toast } from 'sonner';

export default function Product() {
  const navigate = useNavigate();
  const addItem = useCartStore(state => state.addItem);

  const handleAddToCart = () => {
    addItem({
      productId: 'prod-001',
      name: 'Anderson Sofa',
      quantity: 1,
      priceAtPurchase: 115000,
      image: 'https://ceylonfurniture.lk/cdn/shop/files/S-104.jpg?v=1747918164&width=1080'
    });
    toast.success('Anderson Sofa added to cart');
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <div className='w-full py-16 bg-white'>
      <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-12'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start'>
          {/* Left Column - Image */}
          <div className='w-full'>
            <img
              src='https://ceylonfurniture.lk/cdn/shop/files/S-104.jpg?v=1747918164&width=1080'
              alt='Anderson Sofa'
              className='w-full h-auto rounded-4xl object-cover shadow-sm'
            />
          </div>

          {/* Right Column - Details */}
          <div className='flex flex-col'>
            <span className='text-neutral-600 text-sm'>Nivasa Furnitures.</span>
            <h1
              className='text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-900 mt-1'
              style={{ fontFamily: '"Inter", sans-serif' }}
            >
              Anderson Sofa
            </h1>
            <span className='text-neutral-600 mt-2 text-sm'>S-104</span>

            {/* CTA Box */}
            <div className=' rounded-3xl mt-8 gap-6 flex flex-col max-w-lg'>
              <div className='flex items-center gap-4'>
                <span className='text-xl font-bold text-neutral-950/40 line-through'>
                  RS 120 000
                </span>
                <span className='text-3xl font-bold text-neutral-950/70 '>
                  RS 115 000
                </span>
              </div>
              <div className='flex flex-col sm:flex-row gap-4'>
                <button 
                  onClick={handleAddToCart}
                  className='group relative overflow-hidden bg-[#4a4036] text-white px-10 py-4 rounded-full text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-[#2d2620] shadow-xl hover:shadow-2xl'
                >
                  <div className='relative z-10 flex items-center justify-center gap-2'>
                    <ShoppingBag />
                    <span>Add to Cart</span>
                  </div>
                  <div className='absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out'></div>
                </button>
                
                <button 
                  onClick={handleBuyNow}
                  className='group relative overflow-hidden bg-[#aa815b] text-white px-10 py-4 rounded-full text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-[#2d2620] shadow-xl hover:shadow-2xl'
                >
                  <div className='relative z-10 flex items-center justify-center gap-2'>
                    <span>Buy Now</span>
                  </div>
                  <div className='absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out'></div>
                </button>
                {/* <button className='group relative overflow-hidden bg-[#aa815b] text-white px-10 py-4 rounded-full text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-[#2d2620] shadow-xl hover:shadow-2xl'>
                  <Link to='/checkout' className='relative z-10'>
                    <span className='relative z-10'>Buy Now</span>
                  </Link>
                  <div className='absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out'></div>
                </button> */}
              </div>
            </div>

            {/* Social Share */}
            <div className='flex items-center gap-4 mt-10 border-b border-neutral-100 pb-10'>
              <span className='text-neutral-600 text-sm'>Share:</span>
              <div className='flex items-center gap-2'>
                <a
                  href='https://www.facebook.com/sharer.php?u=https://ceylonfurniture.lk/products/s-104'
                  target='_blank'
                  rel='noreferrer'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaFacebookF className='w-4 h-4' />
                </a>
                <a
                  href='https://twitter.com/intent/tweet?text=Anderson%20Sofa&url=https://ceylonfurniture.lk/products/s-104'
                  target='_blank'
                  rel='noreferrer'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaXTwitter className='w-4 h-4' />
                </a>
                <a
                  href='https://pinterest.com/pin/create/button/?url=https://ceylonfurniture.lk/products/s-104&media=//ceylonfurniture.lk/cdn/shop/files/S-104.jpg?crop=center&height=1024&v=1747918164&width=1024&description=Anderson%20Sofa'
                  target='_blank'
                  rel='noreferrer'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaPinterestP className='w-4 h-4' />
                </a>
                <a
                  href='https://web.whatsapp.com/send?text=https://ceylonfurniture.lk/products/s-104'
                  target='_blank'
                  rel='noreferrer'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaWhatsapp className='w-4 h-4' />
                </a>
                <a
                  href='mailto:?&subject=Anderson%20Sofa&body=https://ceylonfurniture.lk/products/s-104'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaEnvelope className='w-4 h-4' />
                </a>
                <a
                  href='#'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <LinkIcon className='w-4 h-4' />
                </a>
              </div>
            </div>

            {/* Description & Details */}
            <div className='mt-8 space-y-6 text-neutral-700 text-sm leading-relaxed'>
              <div>
                <strong className='text-neutral-900 block mb-2 text-base'>
                  Description:
                </strong>
                <p>
                  The Anderson Sofa Set is a perfect harmony of mid-century
                  style and modern craftsmanship. Featuring a clean, minimal
                  teak wood frame with slightly tapered legs and deep navy blue
                  cushions, this set adds sophistication to any living room or
                  office lounge. The open-arm design enhances airiness while
                  offering exceptional comfort.
                </p>
              </div>

              <div>
                <strong className='text-neutral-900'>Includes:</strong> One
                3-seater sofa, two single armchairs, and a matching wooden
                coffee table with a rattan shelf base.
              </div>

              <div>
                <strong className='text-neutral-900'>SKU:</strong> ANDERSON-SET
              </div>

              <div>
                <strong className='text-neutral-900 block mb-2 text-base'>
                  Key Features:
                </strong>
                <ul className='list-none space-y-1'>
                  <li>
                    <strong className='font-medium text-neutral-900'>
                      Material:
                    </strong>{' '}
                    Solid teak wood frame with cushioned fabric upholstery
                  </li>
                  <li>
                    <strong className='font-medium text-neutral-900'>
                      Color:
                    </strong>{' '}
                    Natural teak with navy blue seat and back cushions
                  </li>
                  <li>
                    <strong className='font-medium text-neutral-900'>
                      Seating Capacity:
                    </strong>{' '}
                    5 people
                  </li>
                  <li>
                    <strong className='font-medium text-neutral-900'>
                      Style:
                    </strong>{' '}
                    Mid-century modern with minimal elegance
                  </li>
                  <li>
                    <strong className='font-medium text-neutral-900'>
                      Durability:
                    </strong>{' '}
                    10-year warranty on wood frame and structure
                  </li>
                </ul>
              </div>

              <div>
                <strong className='text-neutral-900'>Manufacturer:</strong>{' '}
                Nivasa Furnitures.
              </div>

              <div>
                <strong className='text-neutral-900 block mb-2 text-base'>
                  Collection(s):
                </strong>
                <ul className='list-none space-y-1 text-neutral-700'>
                  <li>Living Room Furniture</li>
                  <li>Sofa Sets</li>
                  <li>Wooden Sofas</li>
                  <li>Modern Minimalist Collection</li>
                  <li>Teak Frame Seating</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FAQ />
    </div>
  );
}
