import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';

function Footer() {
  return (
    <footer className='w-full'>
      {/* Get In Touch Banner */}
      <div className='px-4 sm:px-8 lg:px-16 pb-12 pt-8'>
        <div className='max-w-350 mx-auto bg-[#f6f5f3] rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8'>
          {/* Left: Image & Text */}
          <div className='flex flex-col sm:flex-row items-center text-center sm:text-left gap-6 lg:gap-10'>
            <div className='w-32 h-32 sm:w-40 sm:h-40 shrink-0'>
              <img
                src='/images/footer/1.png'
                alt='Chair'
                className='w-full h-full object-contain mix-blend-multiply'
              />
            </div>
            <div>
              <h3 className='text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-2 md:mb-3 tracking-tight'>
                Get In Touch
              </h3>
              <p className='text-neutral-500 text-sm md:text-base'>
                Join our mailing list and receive a 20% discount
              </p>
            </div>
          </div>

          {/* Right: Input */}
          <div className='flex flex-col sm:flex-row w-full lg:max-w-xl items-center gap-3 md:gap-4'>
            <input
              type='email'
              placeholder='Enter your email address'
              className='flex-1 w-full px-6 py-4 outline-none text-sm text-neutral-700 bg-white rounded-full shadow-[0_2px_15px_rgba(0,0,0,0.03)] focus:ring-2 focus:ring-[#4a4036]/20 transition-shadow'
            />

            <Button linkPath='/' linkText='Subscribe' />
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className='bg-[#f6f5f3] pt-16 pb-8'>
        <div className='max-w-350 mx-auto px-4 sm:px-8 lg:px-16'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 mb-16'>
            {/* Brand & Social */}
            <div className='col-span-1 sm:col-span-2 lg:col-span-2 pr-0 lg:pr-12'>
              <img
                src='/logo/nivasa-furniture-logo-full-edit.png'
                alt='Nivasa Logo'
                className='h-8 md:h-10 w-auto mb-6 object-contain mix-blend-multiply opacity-90'
              />
              <p className='text-sm text-neutral-500 leading-relaxed mb-6 font-medium'>
                Nivasa delivers modern, sustainable furniture crafted for
                lasting comfort.
              </p>
              <div className='flex items-center gap-3'>
                <a
                  href='#'
                  className='w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-neutral-600 hover:text-[#a77348] transition-colors'
                >
                  <FaFacebookF className='w-4 h-4' />
                </a>
                <a
                  href='#'
                  className='w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-neutral-600 hover:text-[#a77348] transition-colors'
                >
                  <FaInstagram className='w-4 h-4' />
                </a>
                <a
                  href='#'
                  className='w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-neutral-600 hover:text-[#a77348] transition-colors'
                >
                  <FaXTwitter className='w-4 h-4' />
                </a>
                <a
                  href='#'
                  className='w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-neutral-600 hover:text-[#a77348] transition-colors'
                >
                  <FaYoutube className='w-4 h-4' />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className='text-sm font-bold text-neutral-900 tracking-wide uppercase mb-6'>
                About
              </h4>
              <ul className='flex flex-col gap-4 text-sm text-neutral-500 font-medium'>
                <li>
                  <Link
                    to='#'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Partnership
                  </Link>
                </li>
                <li>
                  <Link
                    to='#'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link
                    to='#'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='text-sm font-bold text-neutral-900 tracking-wide uppercase mb-6'>
                Categories
              </h4>
              <ul className='flex flex-col gap-4 text-sm text-neutral-500 font-medium'>
                <li>
                  <Link
                    to='/categories/living-room'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Living Room
                  </Link>
                </li>
                <li>
                  <Link
                    to='/categories/bedroom'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Bedroom
                  </Link>
                </li>
                <li>
                  <Link
                    to='/categories/dining-room'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Dining Room
                  </Link>
                </li>
                <li>
                  <Link
                    to='/categories/tv-console'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    TV Console
                  </Link>
                </li>
                <li>
                  <Link
                    to='/categories/other-furniture'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Other Furniture
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='text-sm font-bold text-neutral-900 tracking-wide uppercase mb-6'>
                Resource
              </h4>
              <ul className='flex flex-col gap-4 text-sm text-neutral-500 font-medium'>
                <li>
                  <Link
                    to='#'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    to='#'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    to='#'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    Log in
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='text-sm font-bold text-neutral-900 tracking-wide uppercase mb-6'>
                Contact
              </h4>
              <ul className='flex flex-col gap-4 text-sm text-neutral-500 font-medium'>
                <li>
                  <a
                    href='tel:+94771234567'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    +94 77 123 4567
                  </a>
                </li>
                <li>
                  <a
                    href='mailto:hello@nivasa.com'
                    className='hover:text-neutral-900 transition-colors'
                  >
                    hello@nivasa.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className='border-t border-black/5 pt-8 text-center'>
            <p className='text-xs sm:text-sm text-neutral-500 font-medium'>
              &copy; 2026 Nivasa. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
