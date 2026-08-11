import Nav from '@/layouts/user/Nav';
import Hero from '@/layouts/user/Hero';

function UserLayout() {
  return (
    <div className='flex flex-col h-screen'>
      <div>
        <Nav />
      </div>
      <div className='flex-1'>
        <Hero />
      </div>
    </div>
  );
}

export default UserLayout;
