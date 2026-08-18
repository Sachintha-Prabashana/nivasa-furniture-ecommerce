import TopBanner from '@/layouts/user/TopBanner';
import Nav from '@/layouts/user/Nav';
import Hero from '@/layouts/user/Hero';
import CategoryIcons from '@/layouts/user/CategoryIcons';
import FavCollection from '@/layouts/user/FavCollection';
import CategoriesGrid from '@/layouts/user/CategoriesGrid';
import NewArrivals from './user/NewArrivals';
import WhyUs from '@/layouts/user/WhyUs';
import NewThisWeek from '@/layouts/user/NewThisWeek';
import Testimonials from '@/layouts/user/Testimonials';
import Footer from '@/layouts/user/Footer';

function UserLayout() {
  return (
    <div className='flex flex-col min-h-screen'>
      <TopBanner />
      <div className='sticky top-0 z-50 w-full'>
        <Nav />
      </div>
      <div className='flex-1'>
        <Hero />
      </div>
      <CategoryIcons />
      <NewArrivals />
      <FavCollection />
      <CategoriesGrid />
      <WhyUs />
      <Testimonials />
      <NewThisWeek />
      <Footer />
    </div>
  );
}

export default UserLayout;
