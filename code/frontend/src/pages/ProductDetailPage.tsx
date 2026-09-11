import { useState, useEffect } from 'react';
import { ShoppingBag, LinkIcon } from 'lucide-react';
import {
  FaFacebookF,
  FaXTwitter,
  FaPinterestP,
  FaWhatsapp,
  FaEnvelope,
} from 'react-icons/fa6';
import FAQ from '@/components/home/FAQ';
import { useNavigate, useParams } from 'react-router-dom';
import { useCartStore } from '../stores/cart.store';
import { toast } from 'sonner';
import { getProductDoc } from '@/services/product.service';
import type { Product as DbProduct } from '@/types/product.types';

export default function Product() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore(state => state.addItem);
  
  const [product, setProduct] = useState<DbProduct | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      if (!productId) return;
      try {
        const data = await getProductDoc(productId);
        setProduct(data);
      } catch (error) {
        console.error('Failed to load product:', error);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      quantity: 1,
      priceAtPurchase: product.price,
      image: product.images[0] || ''
    });
    toast.success(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="w-full min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#4a4036]"></span>
      </div>
    );
  }

  if (!product) {
    return <div className="w-full py-32 text-center text-red-500">Product not found.</div>;
  }

  return (
    <div className='w-full py-16 bg-white'>
      <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-12'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start'>
          {/* Left Column - Image */}
          <div className='w-full'>
            <img
              src={product.images[0] || 'https://via.placeholder.com/800'}
              alt={product.name}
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
              {product.name}
            </h1>
            <span className='text-neutral-600 mt-2 text-sm'>{product.itemCode}</span>

            {/* CTA Box */}
            <div className=' rounded-3xl mt-8 gap-6 flex flex-col max-w-lg'>
              <div className='flex items-center gap-4'>
                <span className='text-3xl font-bold text-neutral-950/70 '>
                  LKR {product.price.toLocaleString()}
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
              </div>
            </div>

            {/* Social Share */}
            <div className='flex items-center gap-4 mt-10 border-b border-neutral-100 pb-10'>
              <span className='text-neutral-600 text-sm'>Share:</span>
              <div className='flex items-center gap-2'>
                <a
                  href={`https://www.facebook.com/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                  target='_blank'
                  rel='noreferrer'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaFacebookF className='w-4 h-4' />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(product.name)}&url=${encodeURIComponent(window.location.href)}`}
                  target='_blank'
                  rel='noreferrer'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaXTwitter className='w-4 h-4' />
                </a>
                <a
                  href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(window.location.href)}&media=${encodeURIComponent(product.images?.[0] || '')}&description=${encodeURIComponent(product.name)}`}
                  target='_blank'
                  rel='noreferrer'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaPinterestP className='w-4 h-4' />
                </a>
                <a
                  href={`https://web.whatsapp.com/send?text=${encodeURIComponent(window.location.href)}`}
                  target='_blank'
                  rel='noreferrer'
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaWhatsapp className='w-4 h-4' />
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(product.name)}&body=${encodeURIComponent(window.location.href)}`}
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                >
                  <FaEnvelope className='w-4 h-4' />
                </a>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    navigator.clipboard.writeText(window.location.href).then(() => {
                      toast.success('Link copied to clipboard');
                    });
                  }}
                  className='w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-neutral-100 text-neutral-800 transition-colors'
                  aria-label='Copy link'
                >
                  <LinkIcon className='w-4 h-4' />
                </button>
              </div>
            </div>

            {/* Description & Details */}
            <div className='mt-8 space-y-6 text-neutral-700 text-sm leading-relaxed'>
              <div>
                <strong className='text-neutral-900 block mb-2 text-base'>
                  Description:
                </strong>
                <p>
                  {product.description || 'No description available for this product.'}
                </p>
              </div>

              <div>
                <strong className='text-neutral-900'>SKU:</strong> {product.itemCode}
              </div>

              <div>
                <strong className='text-neutral-900 block mb-2 text-base'>
                  Availability:
                </strong>
                <p>
                  {product.stockCount > 0 
                    ? `In Stock (${product.stockCount} available)` 
                    : 'Out of Stock'
                  }
                </p>
              </div>

              <div>
                <strong className='text-neutral-900'>Manufacturer:</strong>{' '}
                Nivasa Furnitures.
              </div>
            </div>
          </div>
        </div>
      </div>
      <FAQ />
    </div>
  );
}
