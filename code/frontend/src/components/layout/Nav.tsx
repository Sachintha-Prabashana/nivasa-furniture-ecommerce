import { useState } from 'react';
import { User, Search, ShoppingCart, Loader2, Trash2, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
// import Logo from '/logo/nivasa-logo-primary.png';
import Logo from '/logo/nivasa-furniture-logo-full-edit.png';
import { Link, NavLink } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCurrentUser, useLogin, useRegister, useLogout } from '../../hooks/useAuth';
import { useCartStore } from '../../stores/cart.store';
import { loginSchema, registerSchema, type LoginFormData, type RegisterFormData } from '../../validation/auth.validation';
import { UserRole } from '../../types/user.types';
import { PATHS } from '../../routes/routePaths';
import { OrdersDrawer } from '../user/OrdersDrawer';
import { getAllProductDocs } from '../../services/product.service';
import type { Product as DbProduct } from '../../types/product.types';
import { PasswordRequirementTracker } from '../auth/PasswordRequirementTracker';

const getInitials = (name?: string): string => {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
};


const navCategories = [
  {
    name: 'Living Room',
    link: '/categories/living-room',
    menu: {
      columns: [
        {
          title1: 'Sofas',
          title1Slug: 'living-room-sofas',
          links1: [
            { name: 'Teak Sofas', slug: 'teak-sofas' },
            { name: 'Full cushion sofas', slug: 'full-cushion-sofas' }
          ],
          title2: 'Chairs',
          title2Slug: 'living-room-chairs',
          links2: [
            { name: 'Relaxing Chairs', slug: 'relaxing-chairs' },
            { name: 'Wing Chairs', slug: 'wing-chairs' }
          ]
        },
        {
          title1: 'Couch',
          title1Slug: 'living-room-couch',
          links1: [
            { name: 'Classic couch', slug: 'classic-couch' },
            { name: 'Modern couch', slug: 'modern-couch' }
          ],
          title2: '',
          title2Slug: '',
          links2: []
        }
      ],
      images: [
        { title: 'Sofa', img: '/images/categories/sofas.png', bg: 'bg-[#e5dfd8]', link: '/categories/living-room-sofas' },
        { title: 'Chairs', img: '/images/categories/chairs-new.png', bg: 'bg-[#cfd1d3]', link: '/categories/living-room-chairs' }
      ]
    }
  },
  {
    name: 'Bedroom',
    link: '/categories/bedroom',
    menu: {
      columns: [
        {
          title1: 'Beds',
          title1Slug: 'bedroom-beds',
          links1: [
            { name: 'Teak Beds', slug: 'teak-beds' },
            { name: 'Mahogany Beds', slug: 'mahogany-beds' }
          ],
          title2: 'Wardrobes',
          title2Slug: 'bedroom-wardrobes',
          links2: [
            { name: '2-Door Wardrobes', slug: '2-door-wardrobes' },
            { name: 'Sliding Door Wardrobes', slug: 'sliding-door-wardrobes' }
          ]
        },
        {
          title1: 'Dressers & Chests',
          title1Slug: 'bedroom-dressers',
          links1: [
            { name: 'Dressing Tables', slug: 'dressing-tables' },
            { name: 'Nightstands', slug: 'nightstands' }
          ],
          title2: 'Mattresses',
          title2Slug: 'bedroom-mattresses',
          links2: [
            { name: 'Spring Mattresses', slug: 'spring-mattresses' },
            { name: 'Foam Mattresses', slug: 'foam-mattresses' }
          ]
        }
      ],
      images: [
        { title: 'Beds', img: '/images/categories/bedroom.png', bg: 'bg-[#dcdedf]', link: '/categories/bedroom-beds' },
        { title: 'Wardrobes', img: '/images/categories/bedroom-wardrobes.png', bg: 'bg-[#e5dfd8]', link: '/categories/bedroom-wardrobes' }
      ]
    }
  },
  {
    name: 'Dining Room',
    link: '/categories/dining-room',
    menu: {
      columns: [
        {
          title1: 'Dining Tables',
          title1Slug: 'dining-tables',
          links1: [
            { name: '4-Seater Tables', slug: '4-seater-tables' },
            { name: '6-Seater Tables', slug: '6-seater-tables' }
          ],
          title2: 'Dining Chairs',
          title2Slug: 'dining-chairs',
          links2: [
            { name: 'Wooden Chairs', slug: 'wooden-chairs' },
            { name: 'Upholstered Chairs', slug: 'upholstered-chairs' }
          ]
        },
        {
          title1: 'Storage',
          title1Slug: 'dining-storage',
          links1: [
            { name: 'Display Cabinets', slug: 'display-cabinets' }
          ],
          title2: 'Bar Furniture',
          title2Slug: 'dining-bar',
          links2: [
            { name: 'Bar Stools', slug: 'bar-stools' },
            { name: 'Bar Cabinets', slug: 'bar-cabinets' }
          ]
        }
      ],
      images: [
        { title: 'Dining Sets', img: '/images/categories/tables.png', bg: 'bg-[#e5dfd8]', link: '/categories/dining-tables' },
        { title: 'Cabinets', img: '/images/categories/storage.png', bg: 'bg-[#cfd1d3]', link: '/categories/dining-storage' }
      ]
    }
  },
  {
    name: 'TV Console',
    link: '/categories/tv-console',
    menu: {
      columns: [
        {
          title1: 'TV Stands',
          title1Slug: 'tv-stands',
          links1: [
            { name: 'Modern TV Stands', slug: 'modern-tv-stands' },
            { name: 'Wall-mounted Units', slug: 'wall-mounted-units' }
          ],
          title2: 'Media Storage',
          title2Slug: 'media-storage',
          links2: [
            { name: 'Media Consoles', slug: 'media-consoles' }
          ]
        },
        {
          title1: 'Display',
          title1Slug: 'tv-display',
          links1: [
            { name: 'Shelving Units', slug: 'shelving-units' },
            { name: 'Bookcases', slug: 'bookcases' }
          ],
          title2: 'Accessories',
          title2Slug: 'tv-accessories',
          links2: [
            { name: 'Lighting', slug: 'lighting' }
          ]
        }
      ],
      images: [
        { title: 'Consoles', img: '/images/categories/tv-console.png', bg: 'bg-[#dcdedf]', link: '/categories/tv-stands' },
        { title: 'Display Units', img: '/images/categories/tv-display.png', bg: 'bg-[#e5dfd8]', link: '/categories/tv-display' }
      ]
    }
  },
  {
    name: 'Office',
    link: '/categories/office-furniture',
    menu: {
      columns: [
        {
          title1: 'Desks & Chairs',
          title1Slug: 'office-furniture',
          links1: [
            { name: 'Office Desks', slug: 'office-desks' },
            { name: 'Office Chairs', slug: 'office-chairs' }
          ],
          title2: '',
          title2Slug: '',
          links2: []
        },
        {
          title1: 'Storage',
          title1Slug: 'filing-cabinets',
          links1: [
            { name: 'Filing Cabinets', slug: 'filing-cabinets' }
          ],
          title2: '',
          title2Slug: '',
          links2: []
        }
      ],
      images: [
        { title: 'Office Spaces', img: '/images/categories/4.png', bg: 'bg-[#e5dfd8]', link: '/categories/office-furniture' }
      ]
    }
  }
];

function Nav() {
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<DbProduct[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [allProducts, setAllProducts] = useState<DbProduct[] | null>(null);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    
    setIsSearching(true);
    try {
      let products = allProducts;
      if (!products) {
        products = await getAllProductDocs();
        setAllProducts(products);
      }
      
      const lowerQuery = query.toLowerCase();
      const results = products.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) || 
        (p.description && p.description.toLowerCase().includes(lowerQuery))
      );
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const { items: cartItems, cartTotal, itemCount, updateQuantity, removeItem } = useCartStore();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isOrdersDrawerOpen, setIsOrdersDrawerOpen] = useState(false);
  const [activeMenuIndex, setActiveMenuIndex] = useState<number | null>(null);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const user = useCurrentUser();
  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const logoutMutation = useLogout();

  const initials = getInitials(user?.name);

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: errorsLogin },
    reset: resetLoginForm,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const {
    register: registerRegister,
    handleSubmit: handleRegisterSubmit,
    formState: { errors: errorsRegister },
    watch: watchRegister,
    reset: resetRegisterForm,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
    defaultValues: { name: '', email: '', phone: '', password: '', confirmPassword: '' },
  });

  const watchPassword = watchRegister('password') || '';

  const passwordRegisterProps = registerRegister('password');
  const confirmPasswordRegisterProps = registerRegister('confirmPassword');

  const handleTabChange = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    resetLoginForm();
    resetRegisterForm();
    setShowLoginPassword(false);
    setShowRegisterPassword(false);
    setShowRegisterConfirmPassword(false);
  };

  const onLoginSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data, {
      onSuccess: () => {
        toast.success('Logged in successfully!');
        setIsDrawerOpen(false);
        resetLoginForm();
      },
      onError: (err) => {
        toast.error(err.message || 'Login failed. Please try again.');
      },
    });
  };

  const onRegisterSubmit = (data: RegisterFormData) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        toast.success('Account registered successfully!');
        setIsDrawerOpen(false);
        resetRegisterForm();
      },
      onError: (err) => {
        toast.error(err.message || 'Registration failed.');
      },
    });
  };

  return (
    <>
      <div className='navbar bg-base-100 shadow-sm xl:py-3 xl:px-10 relative'>
        <div className='navbar-start'>
          <label htmlFor='drawer-mobile-menu' className='btn btn-ghost xl:hidden'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-6 w-6'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M4 6h16M4 12h8m-8 6h16'
              />
            </svg>
          </label>
          <Link to='/'>
            <img
              src={Logo}
              alt=''
              className='object-cover sm:object-contain max-h-15 sm:min-w-60'
            />
          </Link>
        </div>
        <div className='navbar-center hidden xl:flex h-full items-center'>
          <div className='flex px-1 text-[17px] font-medium h-full items-center gap-2'>
            
            <NavLink 
              to='/'
              className={({ isActive }) => `group relative inline-block overflow-hidden rounded-full px-5 py-2 transition-colors ${isActive ? 'text-white' : 'text-black hover:text-white'}`}
            >
              {({ isActive }) => (
                <>
                  <span className={`absolute inset-0 z-0 rounded-full bg-black transition-transform duration-300 ease-in-out ${isActive ? 'translate-y-0' : 'translate-y-full group-hover:translate-y-0'}`} />
                  <span className='relative z-10'>Home</span>
                </>
              )}
            </NavLink>

            {navCategories.map((cat, index) => (
              <div 
                key={index} 
                className='h-full flex items-center'
                onMouseEnter={() => setActiveMenuIndex(index)}
                onMouseLeave={() => setActiveMenuIndex(null)}
              >
                <NavLink 
                  to={cat.link}
                  onClick={() => setActiveMenuIndex(null)}
                  className={({ isActive }) => `group/navlink relative inline-block overflow-hidden rounded-full px-5 py-2 transition-colors ${isActive ? 'text-white' : (activeMenuIndex === index ? 'text-white' : 'text-black hover:text-white')}`}
                >
                  {({ isActive }) => (
                    <>
                      <span className={`absolute inset-0 z-0 rounded-full bg-black transition-transform duration-300 ease-in-out ${isActive ? 'translate-y-0' : (activeMenuIndex === index ? 'translate-y-0' : 'translate-y-full group-hover/navlink:translate-y-0')}`} />
                      <span className='relative z-10'>{cat.name}</span>
                    </>
                  )}
                </NavLink>
                
                {/* Full Width Mega Menu Dropdown */}
                <div 
                  className={`absolute top-full left-0 w-full transition-all duration-300 z-[999] pt-2 ${activeMenuIndex === index ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                >
                  <div className='bg-white shadow-2xl border-t border-neutral-100 w-full' onClick={() => setActiveMenuIndex(null)}>
                    <div className='max-w-[1300px] mx-auto p-10 flex items-start justify-between gap-12'>
                      {/* Links Section */}
                      <div className='flex-1'>
                        <div className='grid grid-cols-2 gap-x-8 gap-y-12'>
                          {cat.menu.columns.map((col, cIdx) => (
                            <div key={cIdx}>
                              {col.title1 && (
                                <>
                                  <Link to={`/categories/${col.title1Slug}`} className='font-bold text-xl mb-5 text-neutral-900 block hover:text-neutral-600 transition-colors'>{col.title1}</Link>
                                  <ul className='flex flex-col gap-3 text-neutral-600 font-normal'>
                                    {col.links1.map((link, lIdx) => (
                                      <li key={lIdx}><Link to={`/categories/${link.slug}`} className='hover:text-black transition-colors'>{link.name}</Link></li>
                                    ))}
                                  </ul>
                                </>
                              )}

                              {col.title2 && (
                                <>
                                  <Link to={`/categories/${col.title2Slug}`} className='font-bold text-xl mb-5 mt-10 text-neutral-900 block hover:text-neutral-600 transition-colors'>{col.title2}</Link>
                                  <ul className='flex flex-col gap-3 text-neutral-600 font-normal'>
                                    {col.links2.map((link, lIdx) => (
                                      <li key={lIdx}><Link to={`/categories/${link.slug}`} className='hover:text-black transition-colors'>{link.name}</Link></li>
                                    ))}
                                  </ul>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                        
                        <div className='mt-10 pt-6 border-t border-neutral-200'>
                          <Link to={cat.link} className='flex items-center justify-between font-bold text-xl text-neutral-900 hover:text-neutral-600 transition-colors'>
                            View All {cat.name}
                            <span>→</span>
                          </Link>
                        </div>
                      </div>

                      {/* Images Section */}
                      <div className='flex gap-6 shrink-0'>
                        {cat.menu.images.map((img, iIdx) => (
                          <Link to={img.link || '#'} key={iIdx} className={`block relative w-[280px] h-[450px] rounded-3xl overflow-hidden group/img cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-500 ${img.bg}`}>
                            <img src={img.img} alt={img.title} className='absolute inset-0 w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700' />
                            {/* Gradient Overlay */}
                            <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 group-hover/img:opacity-100 transition-opacity duration-500'></div>
                            
                            <div className='absolute bottom-6 left-6 right-6 flex items-center justify-between z-10'>
                              <span className='font-bold text-2xl text-white tracking-tight drop-shadow-md'>{img.title}</span>
                              <div className='w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover/img:bg-white group-hover/img:text-black transition-all duration-300'>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover/img:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}


          </div>
        </div>
        <div className='navbar-end flex gap-4 items-center'>
          <label
            htmlFor='drawer-search'
            className='cursor-pointer hover:opacity-70 transition-opacity'
          >
            <Search />
          </label>
          <label
            htmlFor='drawer-cart'
            className='cursor-pointer hover:opacity-70 transition-opacity flex items-center justify-center relative'
          >
            <ShoppingCart />
            {itemCount > 0 && (
              <span className='absolute -top-2 -right-2 bg-[#4a4036] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full'>
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </label>
          <label
            htmlFor='my-drawer-1'
            className='cursor-pointer hover:opacity-70 transition-opacity'
          >
            <User />
          </label>
        </div>
      </div>
      <div className='drawer drawer-end z-999'>
        <input 
          id='my-drawer-1' 
          type='checkbox' 
          className='drawer-toggle' 
          checked={isDrawerOpen}
          onChange={(e) => setIsDrawerOpen(e.target.checked)}
        />
        <div className='drawer-side'>
          <label
            htmlFor='my-drawer-1'
            aria-label='close sidebar'
            className='drawer-overlay'
          ></label>
          <div className='bg-base-100 min-h-full w-80 sm:w-96 p-6 sm:p-8 flex flex-col relative'>
            <label
              htmlFor='my-drawer-1'
              className='btn btn-sm btn-circle btn-ghost absolute right-4 top-4'
            >
              ✕
            </label>

            {user ? (
              <div className='flex flex-col gap-4 flex-1 mt-6'>
                <div className='flex flex-col items-center gap-2 p-6 bg-base-200 rounded-2xl'>
                  <div className='w-16 h-16 rounded-full bg-[#4a4036] text-white font-serif font-bold text-2xl flex items-center justify-center shadow-md select-none'>
                    {initials}
                  </div>
                  <h3 className='text-lg font-bold text-[#4a4036] mt-2'>{user.name}</h3>
                  <p className='text-xs text-base-content/70'>{user.email}</p>
                  <span className='badge bg-[#4a4036] text-white font-semibold text-[10px] tracking-wider uppercase mt-1 px-3 py-1.5 border-none'>
                    {user.role}
                  </span>
                </div>

                <div className='flex flex-col gap-2 mt-4'>
                  {user.role === UserRole.ADMIN && (
                    <Link
                      to={PATHS.ADMIN}
                      onClick={() => setIsDrawerOpen(false)}
                      className='btn bg-[#4a4036] hover:bg-[#2d2620] text-white w-full border-none'
                    >
                      Admin Portal
                    </Link>
                  )}
                  {user.role === UserRole.CUSTOMER && (
                    <button
                      onClick={() => {
                        setIsOrdersDrawerOpen(true);
                        setIsDrawerOpen(false);
                      }}
                      className='btn bg-[#aa815b] hover:bg-[#8f6d4d] text-white w-full border-none'
                    >
                      View My Orders
                    </button>
                  )}
                  <button
                    onClick={() =>
                      logoutMutation.mutate(undefined, {
                        onSuccess: () => {
                          toast.success('Logged out successfully!');
                        },
                        onError: (err) => {
                          toast.error(err.message || 'Logout failed.');
                        },
                      })
                    }
                    disabled={logoutMutation.isPending}
                    className='btn btn-outline btn-error w-full'
                  >
                    {logoutMutation.isPending ? 'Logging Out...' : 'Log Out'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className='text-2xl font-bold mb-6 text-[#4a4036]'>
                  {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>

                <div role='tablist' className='tabs tabs-boxed mb-6 bg-base-200'>
                  <button
                    role='tab'
                    className={`tab ${authMode === 'login' ? 'tab-active bg-white text-black font-semibold' : ''}`}
                    onClick={() => handleTabChange('login')}
                  >
                    Login
                  </button>
                  <button
                    role='tab'
                    className={`tab ${authMode === 'register' ? 'tab-active bg-white text-black font-semibold' : ''}`}
                    onClick={() => handleTabChange('register')}
                  >
                    Register
                  </button>
                </div>

                {authMode === 'login' ? (
                  <form onSubmit={handleLoginSubmit(onLoginSubmit)} className='flex flex-col gap-3'>
                    {loginMutation.isError && (
                      <div className='p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-medium'>
                        {loginMutation.error?.message}
                      </div>
                    )}
                    
                    <div className='form-control w-full'>
                      <label className='label'>
                        <span className='label-text font-medium'>Email</span>
                      </label>
                      <input
                        type='email'
                        placeholder='email@example.com'
                        className={`input input-bordered w-full bg-[#f8f6f6] border border-[#d6d0c8] transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-0 ${errorsLogin.email ? 'input-error !border-rose-500 focus:!border-rose-500' : 'focus:border-[#d6d0c8]'}`}
                        {...registerLogin('email')}
                      />
                      {errorsLogin.email && (
                        <p className='text-xs text-rose-500 mt-1'>{errorsLogin.email.message}</p>
                      )}
                    </div>

                    <div className='form-control w-full'>
                      <label className='label'>
                        <span className='label-text font-medium'>Password</span>
                      </label>
                      <div className='relative'>
                        <input
                          type={showLoginPassword ? 'text' : 'password'}
                          placeholder='••••••••'
                          className={`input input-bordered w-full pr-10 bg-[#f8f6f6] border border-[#d6d0c8] transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-0 ${errorsLogin.password ? 'input-error !border-rose-500 focus:!border-rose-500' : 'focus:border-[#d6d0c8]'}`}
                          {...registerLogin('password')}
                        />
                        <button
                          type='button'
                          onClick={() => setShowLoginPassword(!showLoginPassword)}
                          className='absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors'
                        >
                          {showLoginPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
                        </button>
                      </div>
                      {errorsLogin.password && (
                        <p className='text-xs text-rose-500 mt-1'>{errorsLogin.password.message}</p>
                      )}
                      <label className='label'>
                        <a
                          href='#'
                          className='label-text-alt link link-hover text-[#4a4036]'
                        >
                          Forgot password?
                        </a>
                      </label>
                    </div>

                    <button 
                      type="submit"
                      disabled={loginMutation.isPending}
                      className='btn bg-[#4a4036] hover:bg-[#2d2620] text-white w-full mt-2 border-none'
                    >
                      {loginMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                          <span>Logging in...</span>
                        </>
                      ) : 'Log In'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit(onRegisterSubmit)} className='flex flex-col gap-3'>
                    {registerMutation.isError && (
                      <div className='p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-medium'>
                        {registerMutation.error?.message}
                      </div>
                    )}

                    <div className='form-control w-full'>
                      <label className='label'>
                        <span className='label-text font-medium'>Full Name</span>
                      </label>
                      <input
                        type='text'
                        placeholder='John Doe'
                        className={`input input-bordered w-full bg-[#f8f6f6] border border-[#d6d0c8] transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-0 ${errorsRegister.name ? 'input-error !border-rose-500 focus:!border-rose-500' : 'focus:border-[#d6d0c8]'}`}
                        {...registerRegister('name')}
                      />
                      {errorsRegister.name && (
                        <p className='text-xs text-rose-500 mt-1'>{errorsRegister.name.message}</p>
                      )}
                    </div>

                    <div className='form-control w-full'>
                      <label className='label'>
                        <span className='label-text font-medium'>Email</span>
                      </label>
                      <input
                        type='email'
                        placeholder='email@example.com'
                        className={`input input-bordered w-full bg-[#f8f6f6] border border-[#d6d0c8] transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-0 ${errorsRegister.email ? 'input-error !border-rose-500 focus:!border-rose-500' : 'focus:border-[#d6d0c8]'}`}
                        {...registerRegister('email')}
                      />
                      {errorsRegister.email && (
                        <p className='text-xs text-rose-500 mt-1'>{errorsRegister.email.message}</p>
                      )}
                    </div>

                    <div className='form-control w-full'>
                      <label className='label'>
                        <span className='label-text font-medium'>Phone Number</span>
                      </label>
                      <input
                        type='text'
                        placeholder='+94 77 123 4567'
                        className={`input input-bordered w-full bg-[#f8f6f6] border border-[#d6d0c8] transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-0 ${errorsRegister.phone ? 'input-error !border-rose-500 focus:!border-rose-500' : 'focus:border-[#d6d0c8]'}`}
                        {...registerRegister('phone')}
                      />
                      {errorsRegister.phone && (
                        <p className='text-xs text-rose-500 mt-1'>{errorsRegister.phone.message}</p>
                      )}
                    </div>

                    <div className='form-control w-full'>
                      <label className='label'>
                        <span className='label-text font-medium'>Password</span>
                      </label>
                      <div className='relative'>
                        <input
                          type={showRegisterPassword ? 'text' : 'password'}
                          placeholder='••••••••'
                          className={`input input-bordered w-full pr-10 bg-[#f8f6f6] border border-[#d6d0c8] transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-0 ${errorsRegister.password ? 'input-error !border-rose-500 focus:!border-rose-500' : 'focus:border-[#d6d0c8]'}`}
                          {...passwordRegisterProps}
                          onFocus={() => {
                            setIsPasswordFocused(true);
                          }}
                          onBlur={(e) => {
                            passwordRegisterProps.onBlur(e);
                            setIsPasswordFocused(false);
                          }}
                        />
                        <button
                          type='button'
                          onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                          className='absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors'
                        >
                          {showRegisterPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
                        </button>
                      </div>

                      {(isPasswordFocused || watchPassword.length > 0) && (
                        <PasswordRequirementTracker
                          password={watchPassword}
                        />
                      )}
                    </div>

                    <div className='form-control w-full mt-1'>
                      <label className='label'>
                        <span className='label-text font-medium'>Confirm Password</span>
                      </label>
                      <div className='relative'>
                        <input
                          type={showRegisterConfirmPassword ? 'text' : 'password'}
                          placeholder='••••••••'
                          className={`input input-bordered w-full pr-10 bg-[#f8f6f6] border border-[#d6d0c8] transition-colors duration-200 focus:bg-white focus:outline-none focus:ring-0 ${errorsRegister.confirmPassword ? 'input-error !border-rose-500 focus:!border-rose-500' : 'focus:border-[#d6d0c8]'}`}
                          {...confirmPasswordRegisterProps}
                          onFocus={() => {
                            setIsPasswordFocused(true);
                          }}
                          onBlur={(e) => {
                            confirmPasswordRegisterProps.onBlur(e);
                            setIsPasswordFocused(false);
                          }}
                        />
                        <button
                          type='button'
                          onClick={() => setShowRegisterConfirmPassword(!showRegisterConfirmPassword)}
                          className='absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors'
                        >
                          {showRegisterConfirmPassword ? <EyeOff className='w-4 h-4' /> : <Eye className='w-4 h-4' />}
                        </button>
                      </div>
                      {errorsRegister.confirmPassword && (
                        <p className='text-xs text-rose-500 mt-1'>{errorsRegister.confirmPassword.message}</p>
                      )}
                    </div>

                    <button 
                      type="submit"
                      disabled={registerMutation.isPending}
                      className='btn bg-[#4a4036] hover:bg-[#2d2620] text-white w-full mt-4 border-none'
                    >
                      {registerMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                          <span>Signing up...</span>
                        </>
                      ) : 'Sign Up'}
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      {/* Search Drawer */}
      <div className='drawer drawer-end z-999'>
        <input id='drawer-search' type='checkbox' className='drawer-toggle' />
        <div className='drawer-side'>
          <label
            htmlFor='drawer-search'
            aria-label='close sidebar'
            className='drawer-overlay'
          ></label>
          <div className='bg-base-100 min-h-full w-80 sm:w-96 p-6 sm:p-8 flex flex-col relative'>
            <label
              htmlFor='drawer-search'
              className='btn btn-sm btn-circle btn-ghost absolute right-4 top-4'
            >
              ✕
            </label>
            <h2 className='text-2xl font-bold mb-6 text-[#4a4036]'>Search</h2>

            <div className='form-control w-full'>
              <div className='relative'>
                <input
                  type='text'
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder='Search for furniture...'
                  className='input input-bordered w-full pr-12 bg-[#f8f6f6] border border-[#d6d0c8] transition-colors duration-200 focus:bg-white focus:outline-none focus:border-[#4a4036] focus:ring-2 focus:ring-[#4a4036]/20'
                />
                <button className='btn btn-ghost btn-circle absolute right-0 top-0 text-[#4a4036]'>
                  {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className='w-5 h-5' />}
                </button>
              </div>
            </div>

            <div className='mt-8 overflow-y-auto flex-1 pb-20'>
              {!searchQuery.trim() ? (
                <>
                  <h3 className='text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4'>
                    Popular Searches
                  </h3>
                  <div className='flex flex-wrap gap-2'>
                    {['Teak Sofas', 'Coffee Tables', 'Dining Sets', 'Beds'].map(term => (
                      <span 
                        key={term}
                        onClick={() => handleSearch(term)}
                        className='badge badge-lg bg-base-200 border-none rounded-md px-4 py-3 cursor-pointer hover:bg-base-300'
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h3 className='text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4'>
                    Search Results ({searchResults.length})
                  </h3>
                  {searchResults.length > 0 ? (
                    <div className='flex flex-col gap-4'>
                      {searchResults.map(product => (
                        <Link 
                          key={product.id} 
                          to={`/product/${product.id}`}
                          onClick={() => document.getElementById('drawer-search')?.click()}
                          className="flex gap-4 p-2 hover:bg-base-200 rounded-lg transition-colors items-center"
                        >
                          <div className="w-16 h-16 rounded-md overflow-hidden bg-white shrink-0">
                            <img src={product.images[0] || 'https://via.placeholder.com/150'} alt={product.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-neutral-900">{product.name}</h4>
                            <p className="text-xs text-neutral-500 capitalize">{product.categoryId.replace(/-/g, ' ')}</p>
                            <p className="text-sm font-bold text-[#4a4036] mt-1">LKR {product.price.toLocaleString()}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-neutral-500">
                      No products found matching "{searchQuery}"
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cart Drawer */}
      <div className='drawer drawer-end z-999'>
        <input id='drawer-cart' type='checkbox' className='drawer-toggle' />
        <div className='drawer-side'>
          <label
            htmlFor='drawer-cart'
            aria-label='close sidebar'
            className='drawer-overlay'
          ></label>
          <div className='bg-base-100 min-h-full w-80 sm:w-md p-6 sm:p-8 flex flex-col relative'>
            <label
              htmlFor='drawer-cart'
              className='btn btn-sm btn-circle btn-ghost absolute right-4 top-4'
            >
              ✕
            </label>
            <h2 className='text-2xl font-bold mb-6 text-[#4a4036]'>
              Your Cart
            </h2>

            <div className='flex-1 flex flex-col gap-6 overflow-y-auto pr-2'>
              {cartItems.length === 0 ? (
                <div className='text-center py-10 text-neutral-500'>Your cart is empty</div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.productId} className='flex gap-4 border-b border-base-200 pb-4'>
                    <img
                      src={item.image || 'https://via.placeholder.com/300?text=Product'}
                      alt={item.name}
                      className='w-24 h-24 object-cover rounded-xl'
                    />
                    <div className='flex-1 flex flex-col justify-center relative'>
                      <button 
                        onClick={() => removeItem(item.productId)}
                        className='absolute top-0 right-0 text-neutral-400 hover:text-rose-500 transition-colors p-1'
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <h4 className='font-semibold text-neutral-800 text-sm sm:text-base pr-12'>
                        {item.name}
                      </h4>
                      <p className='text-neutral-500 text-xs mt-1'>
                        Qty: {item.quantity}
                      </p>
                      <div className='flex items-center justify-between mt-3'>
                        <span className='font-bold text-[#4a4036]'>
                          LKR {item.priceAtPurchase.toLocaleString()}
                        </span>
                        <div className='flex items-center gap-2 bg-base-200 rounded-lg px-2 py-1'>
                          <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className='text-neutral-500 hover:text-black w-6 text-center'>
                            -
                          </button>
                          <span className='text-sm font-medium w-4 text-center'>
                            {item.quantity}
                          </span>
                          <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className='text-neutral-500 hover:text-black w-6 text-center'>
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className='mt-8 pt-6 border-t border-base-200 pb-10 sm:pb-0'>
                <div className='flex items-center justify-between font-bold text-lg mb-6 text-neutral-800'>
                  <span>Subtotal</span>
                  <span className='text-[#4a4036]'>LKR {cartTotal.toLocaleString()}</span>
                </div>
                <Link 
                  to={PATHS.CHECKOUT}
                  onClick={() => {
                    const drawerCheckbox = document.getElementById('drawer-cart') as HTMLInputElement;
                    if (drawerCheckbox) drawerCheckbox.checked = false;
                  }}
                  className='btn bg-[#4a4036] hover:bg-[#2d2620] text-white w-full border-none rounded-full h-14 text-base flex items-center justify-center'
                >
                  Proceed to Checkout
                </Link>
                <p className='text-xs text-center text-neutral-500 mt-4'>
                  Shipping and taxes calculated at checkout.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Drawer */}
      <div className='drawer z-999'>
        <input id='drawer-mobile-menu' type='checkbox' className='drawer-toggle' />
        <div className='drawer-side'>
          <label
            htmlFor='drawer-mobile-menu'
            aria-label='close sidebar'
            className='drawer-overlay'
          ></label>
          <div className='bg-base-100 min-h-full w-80 p-6 flex flex-col relative'>
            <label
              htmlFor='drawer-mobile-menu'
              className='btn btn-sm btn-circle btn-ghost absolute right-4 top-4'
            >
              ✕
            </label>
            <div className='mb-8 mt-2'>
              <img src={Logo} alt='Nivasa' className='h-10 object-contain' />
            </div>
            
            <ul className='menu menu-md p-0 gap-2 font-medium'>
              <li>
                <NavLink
                  to='/'
                  className={({ isActive }) =>
                    `text-base py-3 rounded-lg ${isActive ? 'bg-[#4a4036] text-white' : 'hover:bg-neutral-100'}`
                  }
                  onClick={() => document.getElementById('drawer-mobile-menu')?.click()}
                >
                  Home
                </NavLink>
              </li>
              {navCategories.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.link}
                    className={({ isActive }) =>
                      `text-base py-3 rounded-lg ${isActive ? 'bg-[#4a4036] text-white' : 'hover:bg-neutral-100'}`
                    }
                    onClick={() => document.getElementById('drawer-mobile-menu')?.click()}
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <OrdersDrawer 
        isOpen={isOrdersDrawerOpen} 
        onClose={() => setIsOrdersDrawerOpen(false)} 
      />
    </>
  );
}

export default Nav;
