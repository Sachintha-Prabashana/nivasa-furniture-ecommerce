import { User, Search, ShoppingCart } from 'lucide-react';
// import Logo from '/logo/nivasa-logo-primary.png';
import Logo from '/logo/nivasa-furniture-logo-full-edit.png';
import { Link, NavLink } from 'react-router-dom';

const menuItems = [
  { name: 'Home', link: '/' },
  { name: 'Living Room', link: '/categories/1' },
  { name: 'Bedroom', link: '/categories/2' },
  { name: 'Dining Room', link: '/categories/3' },
  { name: 'Tv console', link: '/categories/4' },
  { name: 'Other Furnitures', link: '/categories/5' },
];

function Nav() {
  return (
    <>
      <div className='navbar bg-base-100 shadow-sm xl:py-3 xl:px-10'>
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
                  <NavLink
                    to={item.link}
                    className={({ isActive }) =>
                      isActive ? 'font-bold text-[#4a4036]' : ''
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <Link to='/'>
            <img
              src={Logo}
              alt=''
              className='object-cover sm:object-contain max-h-15 sm:min-w-60'
            />
          </Link>
        </div>
        <div className='navbar-center hidden xl:flex'>
          <ul className='menu menu-horizontal px-1 text-[17px] font-medium'>
            {menuItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.link}
                  className={({ isActive }) =>
                    isActive
                      ? 'group relative me-2 inline-block overflow-hidden rounded-full px-5 py-2 text-white bg-black'
                      : 'group relative me-2 inline-block overflow-hidden rounded-full px-5 py-2 text-black hover:text-white'
                  }
                >
                  <span className=' absolute inset-0 z-0 translate-y-full rounded-full bg-black transition-transform duration-300 ease-in-out group-hover:translate-y-0' />
                  <span className='relative z-10'>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className='navbar-end flex gap-4 items-center'>
          <Search className='cursor-pointer' />
          <ShoppingCart className='cursor-pointer' />
          <label
            htmlFor='my-drawer-1'
            className='cursor-pointer hover:opacity-70 transition-opacity'
          >
            <User />
          </label>
        </div>
      </div>
      <div className='drawer drawer-end z-[999] absolute'>
        <input id='my-drawer-1' type='checkbox' className='drawer-toggle' />
        <div className='drawer-side'>
          <label
            htmlFor='my-drawer-1'
            aria-label='close sidebar'
            className='drawer-overlay'
          ></label>
          <ul className='menu bg-base-200 mt-30 w-80 p-4'>
            <h2>Login / Register</h2>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Nav;
