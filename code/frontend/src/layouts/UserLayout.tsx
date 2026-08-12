import Nav from '@/layouts/user/Nav';
import Hero from '@/layouts/user/Hero';
import CategoryIcons from '@/layouts/user/CategoryIcons';
import FavCollection from '@/layouts/user/FavCollection';
import CategoriesGrid from '@/layouts/user/CategoriesGrid';
import NewArrivals from './user/NewArrivals';
import WhyUs from '@/layouts/user/WhyUs';

function UserLayout() {
  return (
    <div className='flex flex-col h-screen'>
      <div>
        <Nav />
      </div>
      <div className='flex-1'>
        <Hero />
      </div>
      <CategoryIcons />
      <FavCollection />
      <CategoriesGrid />
      <NewArrivals />
      <WhyUs />
    </div>
  );
}

export default UserLayout;
