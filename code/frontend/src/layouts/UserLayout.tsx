import TopBanner from '@/layouts/user/TopBanner';
import Nav from '@/layouts/user/Nav';
import Footer from '@/layouts/user/Footer';
import ScrollToTop from '@/components/common/ScrollToTop';

import { Outlet } from 'react-router-dom';

function UserLayout() {
  return (
    <div className='flex flex-col min-h-screen relative'>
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
