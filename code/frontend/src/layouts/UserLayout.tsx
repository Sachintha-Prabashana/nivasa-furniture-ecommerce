import TopBanner from '@/components/layout/TopBanner';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/common/ScrollToTop';

import { Outlet } from 'react-router-dom';

function UserLayout() {
  return (
    <div className='relative'>
      <TopBanner />
      <div className='sticky top-0 z-50 w-full'>
        <Nav />
      </div>
      <Outlet />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default UserLayout;
