import { Video } from 'lucide-react';
import {
  FaFacebookF,
  FaXTwitter,
  FaPinterestP,
  FaWhatsapp,
  FaEnvelope,
} from 'react-icons/fa6';
import FAQ from '@/layouts/user/FAQ';

export default function Product() {
  return (
    <div className='w-full py-16 bg-white'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start'>
          {/* Left Column - Image */}
          <div className='w-full'>
            <img
              src='https://ceylonfurniture.lk/cdn/shop/files/S-104.jpg?v=1747918164&width=1080'
              alt='Anderson Sofa'
              className='w-full h-auto rounded-[2rem] object-cover shadow-sm'
            />
          </div>

          {/* Right Column - Details */}
          <div className='flex flex-col'>
            <span className='text-neutral-600 text-sm'>Ceylon Furniture</span>
            <h1
              className='text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-neutral-900 mt-1'
              style={{ fontFamily: '"Inter", sans-serif' }}
            >
              Anderson Sofa
            </h1>
            <span className='text-neutral-600 mt-2 text-sm'>S-104</span>

            {/* CTA Box */}
            <div className='bg-[#f8f7f5] rounded-3xl p-6 sm:p-8 mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-6'>
              <div className='flex items-center gap-4 flex-1'>
                <div className='shrink-0 text-black'>
                  <Video className='w-10 h-10' strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className='font-bold text-neutral-900 text-sm'>
                    See It Live, Free!
                  </h3>
                  <p className='text-sm text-neutral-600 mt-0.5 leading-snug'>
                    Request WhatsApp Video Call from Our Showroom
                  </p>
                </div>
              </div>
              <button className='bg-black text-white px-8 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap hover:bg-neutral-800 transition-colors w-full sm:w-auto shrink-0'>
                Book Now
              </button>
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
                Ceylon Furnitures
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
