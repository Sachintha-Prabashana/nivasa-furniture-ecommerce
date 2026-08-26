import { useState } from 'react';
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
  const [authMode, setAuthMode] = useState('login');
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
      <div className='drawer drawer-end z-[999]'>
        <input id='my-drawer-1' type='checkbox' className='drawer-toggle' />
        <div className='drawer-side'>
          <label
            htmlFor='my-drawer-1'
            aria-label='close sidebar'
            className='drawer-overlay'
          ></label>
          <div className='bg-base-100 min-h-full w-80 sm:w-96 p-6 sm:p-8 flex flex-col relative'>
            <label htmlFor='my-drawer-1' className='btn btn-sm btn-circle btn-ghost absolute right-4 top-4'>✕</label>
            <h2 className='text-2xl font-bold mb-6 text-[#4a4036]'>{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
            
            <div role="tablist" className="tabs tabs-boxed mb-6 bg-base-200">
              <button 
                role="tab" 
                className={`tab ${authMode === 'login' ? 'tab-active bg-white text-black font-semibold' : ''}`}
                onClick={() => setAuthMode('login')}
              >
                Login
              </button>
              <button 
                role="tab" 
                className={`tab ${authMode === 'register' ? 'tab-active bg-white text-black font-semibold' : ''}`}
                onClick={() => setAuthMode('register')}
              >
                Register
              </button>
            </div>

            {authMode === 'login' ? (
              <form className='flex flex-col gap-3'>
                <div className="form-control w-full">
                  <label className="label"><span className="label-text font-medium">Email</span></label>
                  <input type="email" placeholder="email@example.com" className="input input-bordered w-full focus:outline-none focus:border-[#4a4036]" />
                </div>
                <div className="form-control w-full">
                  <label className="label"><span className="label-text font-medium">Password</span></label>
                  <input type="password" placeholder="••••••••" className="input input-bordered w-full focus:outline-none focus:border-[#4a4036]" />
                  <label className="label"><a href="#" className="label-text-alt link link-hover text-[#4a4036]">Forgot password?</a></label>
                </div>
                <button className="btn bg-[#4a4036] hover:bg-[#2d2620] text-white w-full mt-2 border-none">Log In</button>
              </form>
            ) : (
              <form className='flex flex-col gap-3'>
                <div className="form-control w-full">
                  <label className="label"><span className="label-text font-medium">Full Name</span></label>
                  <input type="text" placeholder="John Doe" className="input input-bordered w-full focus:outline-none focus:border-[#4a4036]" />
                </div>
                <div className="form-control w-full">
                  <label className="label"><span className="label-text font-medium">Email</span></label>
                  <input type="email" placeholder="email@example.com" className="input input-bordered w-full focus:outline-none focus:border-[#4a4036]" />
                </div>
                <div className="form-control w-full">
                  <label className="label"><span className="label-text font-medium">Password</span></label>
                  <input type="password" placeholder="••••••••" className="input input-bordered w-full focus:outline-none focus:border-[#4a4036]" />
                </div>
                <button className="btn bg-[#4a4036] hover:bg-[#2d2620] text-white w-full mt-4 border-none">Sign Up</button>
              </form>
            )}
            
            <div className="divider mt-6">OR</div>
            <button className="btn btn-outline w-full gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path></svg>
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Nav;
