import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
} from 'react-icons/fa';

function TopBanner() {
  return (
    <div className='bg-neutral-950 text-neutral-300 py-2 px-4 sm:px-8 lg:px-16 text-xs flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0'>
      {/* Contact Info */}
      <div className='flex items-center gap-6'>
        <div className='flex items-center gap-2 hover:text-white cursor-pointer transition-colors'>
          <FaPhoneAlt className='w-3 h-3' />
          <span>+94 77 123 4567</span>
        </div>
        <div className='flex items-center gap-2 hover:text-white cursor-pointer transition-colors'>
          <FaEnvelope className='w-3 h-3' />
          <span>hello@nivasa.com</span>
        </div>
      </div>

      {/* Promotional Text (Hidden on mobile) */}
      <div className='hidden md:block text-white/70'>
        Free shipping on all orders over LKR 50,000
      </div>

      {/* Social Icons */}
      <div className='flex items-center gap-4'>
        <a href='#' className='hover:text-white transition-colors'>
          <FaInstagram className='w-3.5 h-3.5' />
        </a>
        <a href='#' className='hover:text-white transition-colors'>
          <FaFacebookF className='w-3.5 h-3.5' />
        </a>
        <a href='#' className='hover:text-white transition-colors'>
          <FaTwitter className='w-3.5 h-3.5' />
        </a>
      </div>
    </div>
  );
}

export default TopBanner;
