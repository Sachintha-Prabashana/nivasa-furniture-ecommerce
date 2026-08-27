import CategoriesGrid from '@/components/home/CategoriesGrid';
import CategoryIcons from '@/components/home/CategoryIcons';
import FAQ from '@/components/home/FAQ';
import FavCollection from '@/components/home/FavCollection';
import Hero from '@/components/home/Hero';
import NewArrivals from '@/components/home/NewArrivals';
import NewThisWeek from '@/components/home/NewThisWeek';
import Testimonials from '@/components/home/Testimonials';
import VideoCarousel from '@/components/home/VideoCarousel';
import WhyUs from '@/components/home/WhyUs';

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
