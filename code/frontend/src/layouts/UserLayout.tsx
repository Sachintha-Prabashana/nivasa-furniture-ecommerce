import Nav from '@/layouts/user/Nav';
import Hero from '@/layouts/user/Hero';
import FavCollection from '@/layouts/user/FavCollection';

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
    </div>
  );
}

export default UserLayout;
