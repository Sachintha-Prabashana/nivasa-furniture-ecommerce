import { Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

function TopBanner() {
  return (
    <div className='bg-neutral-950 text-neutral-300 py-2 px-4 sm:px-8 lg:px-16 text-xs sm:text-sm flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0'>
      
      {/* Contact Info */}
      <div className='flex items-center gap-6'>
        <div className='flex items-center gap-2 hover:text-white cursor-pointer transition-colors'>
          <Phone className='w-4 h-4' />
          <span>+1 (800) 123-4567</span>
        </div>
        <div className='flex items-center gap-2 hover:text-white cursor-pointer transition-colors'>
          <Mail className='w-4 h-4' />
          <span>hello@nivasa.com</span>
        </div>
      </div>

      {/* Promotional Text (Hidden on mobile) */}
      <div className='hidden md:block text-white/70'>
        Free shipping on all orders over $500
      </div>

      {/* Social Icons */}
      <div className='flex items-center gap-4'>
        <a href='#' className='hover:text-white transition-colors'>
          <Instagram className='w-4 h-4' />
        </a>
        <a href='#' className='hover:text-white transition-colors'>
          <Facebook className='w-4 h-4' />
        </a>
        <a href='#' className='hover:text-white transition-colors'>
          <Twitter className='w-4 h-4' />
        </a>
      </div>

    </div>
  );
}

export default TopBanner;
