import { User, Search, ShoppingCart } from 'lucide-react';
// import Logo from '/logo/nivasa-logo-primary.png';
import Logo from '/logo/nivasa-furniture-logo-full-edit.png';

const menuItems = [
  { name: 'Home', link: '/' },
  { name: 'Living Room', link: '/living-room' },
  { name: 'Bedroom', link: '/bedroom' },
  { name: 'Dining Room', link: '/dining-room' },
  { name: 'Tv console', link: '/tv-console' },
  { name: 'Other Furnitures', link: '/other-furnitures' },
];

function Nav() {
  return (
    <div className='navbar bg-base-100 shadow-sm xl:py-5 xl:px-10'>
      <div className='navbar-start'>
        <div className='dropdown'>
          <div tabIndex={0} role='button' className='btn btn-ghost xl:hidden'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              {' '}
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M4 6h16M4 12h8m-8 6h16'
              />{' '}
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className='menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow'
          >
            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  className='rounded-full me-2 hover:bg-transparent '
                  href={item.link}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <img
          src={Logo}
          alt=''
          className='object-cover sm:object-contain max-h-15 sm:min-w-60'
        />
      </div>
      <div className='navbar-center hidden xl:flex'>
        <ul className='menu menu-horizontal px-1 text-[17px] font-medium'>
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className='group relative me-2 inline-block overflow-hidden rounded-full px-5 py-2 text-black hover:text-white'
              >
                <span className=' absolute inset-0 z-0 translate-y-full rounded-full bg-black transition-transform duration-300 ease-in-out group-hover:translate-y-0' />
                <span className='relative z-10'>{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className='navbar-end flex gap-3'>
        <Search className='cursor-pointer' />
        <ShoppingCart className='cursor-pointer' />
        <User className='cursor-pointer' />
      </div>
    </div>
  );
}

export default Nav;
