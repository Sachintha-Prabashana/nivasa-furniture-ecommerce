import { ArrowLeft, ArrowRight } from 'lucide-react';

const collections = [
  {
    id: 1,
    title: 'Comfy Wood Chair',
    description: 'A perfect blend of tradition and modern comfort for your everyday use.',
    image: '/images/hero/slides/sm/chair1.png',
  },
  {
    id: 2,
    title: 'Minimalist Chair',
    description: 'Sleek and simple design that fits beautifully into any contemporary space.',
    image: '/images/hero/slides/sm/chair2.png',
  },
  {
    id: 3,
    title: 'Classic Lounge',
    description: 'Premium wood crafted with care for your ultimate relaxation and style.',
    image: '/images/hero/slides/sm/chair3.png',
  },
  {
    id: 4,
    title: 'Ergonomic Seat',
    description: 'Highly supportive and stylish chair designed for long hours of seating.',
    image: '/images/hero/slides/sm/chair4.png',
  },
];

function FavCollection() {
  return (
    <div className='px-20 py-10'>
      <div className='flex'>
        <div className='max-w-xl'>
          <h1 className='text-7xl'>
            Our Favourite <br /> Collection
          </h1>
          <p className='mt-2 text-neutral-950/70'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
          </p>
        </div>
        <div className='grow ml-10 rounded-lg p-5'>
          <div className='flex gap-3'>
            <button className='bg-neutral-950 text-white px-4 py-2 text-sm rounded-full'>
              Desk
            </button>
            <button className='bg-neutral-100 text-neutral-950 px-4 py-2 text-sm rounded-full border'>
              Chair
            </button>
            <button className='bg-neutral-100 text-neutral-950 px-4 py-2 text-sm rounded-full border'>
              Sofa
            </button>
            <button className='bg-neutral-100 text-neutral-950 px-4 py-2 text-sm rounded-full border'>
              Bed
            </button>
          </div>
          <div className='mt-5 flex gap-5'>
            <button className='btn'>
              <ArrowLeft />
            </button>
            <button className='btn'>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <div className='mt-10 flex gap-5 flex-wrap'>
        <div className='flex gap-5 flex-wrap justify-center items-stretch'>
          {collections.map((item) => (
            <div key={item.id} className='card bg-base-100 w-78 shadow-sm border flex flex-col'>
              <figure>
                <div className='px-10 h-60'>
                  <img
                    src={item.image}
                    className='w-full h-60 object-cover'
                    alt={item.title}
                  />
                </div>
              </figure>
              <div className='card-body flex flex-col grow'>
                <h2 className='card-title'>{item.title}</h2>
                <p>{item.description}</p>
                <div className='card-actions justify-end mt-auto'>
                  <button className='btn btn-secondary rounded-full w-full'>Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FavCollection;
