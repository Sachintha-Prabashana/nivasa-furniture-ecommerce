import { ArrowLeft, ArrowRight } from 'lucide-react';
import testImg from '/images/hero/slides/sm/chair1.png';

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
            <button className='bg-neutral-150 text-neutural-950 px-4 py-2 text-sm rounded-full border'>
              Chair
            </button>
            <button className='bg-neutral-150 text-neutural-950 px-4 py-2 text-sm rounded-full border'>
              Sofa
            </button>
            <button className='bg-neutral-150 text-neutural-950 px-4 py-2 text-sm rounded-full border'>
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
      <div className='mt-10 flex gap-5  flex-wrap items-start'>
        <div className='flex gap-5 flex-wrap items-start justify-center'>
          {Array.from({ length: 4 }).map((index) => (
            <div className='card bg-base-100 w-78 shadow-sm border'>
              <figure>
                <div className='px-10 h-80'>
                  <img
                    src={testImg}
                    className='w-full h-60 object-cover'
                    alt='Shoes'
                  />
                </div>
              </figure>
              <div className='card-body'>
                <h2 className='card-title'>Card Title</h2>
                <p>
                  A card component has a figure, a body part, and inside body
                  there are title and actions parts
                </p>
                <div className='card-actions justify-end'>
                  <button className='btn btn-primary'>Buy Now</button>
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
