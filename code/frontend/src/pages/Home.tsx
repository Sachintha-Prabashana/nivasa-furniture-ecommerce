import CategoriesGrid from '@/layouts/user/CategoriesGrid';
import CategoryIcons from '@/layouts/user/CategoryIcons';
import FAQ from '@/layouts/user/FAQ';
import FavCollection from '@/layouts/user/FavCollection';
import Hero from '@/layouts/user/Hero';
import NewArrivals from '@/layouts/user/NewArrivals';
import NewThisWeek from '@/layouts/user/NewThisWeek';
import Testimonials from '@/layouts/user/Testimonials';
import VideoCarousel from '@/layouts/user/VideoCarousel';
import WhyUs from '@/layouts/user/WhyUs';

function Home() {
  return (
    <>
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
      <div className='mb-10'>
        <FAQ />
      </div>
    </>
  );
}

export default Home;
