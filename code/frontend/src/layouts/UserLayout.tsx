import TopBanner from '@/layouts/user/TopBanner';
import Nav from '@/layouts/user/Nav';
import Hero from '@/layouts/user/Hero';
import CategoryIcons from '@/layouts/user/CategoryIcons';
import FavCollection from '@/layouts/user/FavCollection';
import CategoriesGrid from '@/layouts/user/CategoriesGrid';
import VideoCarousel from '@/layouts/user/VideoCarousel';
import NewArrivals from './user/NewArrivals';
import WhyUs from '@/layouts/user/WhyUs';
import NewThisWeek from '@/layouts/user/NewThisWeek';
import Testimonials from '@/layouts/user/Testimonials';
import FAQ from '@/layouts/user/FAQ';
import Footer from '@/layouts/user/Footer';
import ScrollToTop from '@/components/common/ScrollToTop';

function UserLayout() {
  return (
    <div className='flex flex-col min-h-screen relative'>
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
      <VideoCarousel />
      <WhyUs />
      <NewThisWeek />
      <Testimonials />
      <FAQ />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default UserLayout;
