import Nav from '@/layouts/user/Nav';
import Hero from '@/layouts/user/Hero';
import FavCollection from '@/layouts/user/FavCollection';
import CategoriesGrid from '@/layouts/user/CategoriesGrid';
import NewArrivals from './user/NewArrivals';

function UserLayout() {
  return (
    <div className='flex flex-col h-screen'>
      <div>
        <Nav />
      </div>
      <div className='flex-1'>
        <Hero />
      </div>
      <FavCollection />
      <CategoriesGrid />
      <NewArrivals />
    </div>
  );
}

export default UserLayout;
