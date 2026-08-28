import { FaStar } from 'react-icons/fa6';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Interior Designer",
    text: "The craftsmanship is simply unparalleled. Every detail of the furniture exudes quality, transforming my clients' living rooms into a true sanctuary of comfort.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Architect",
    text: "I've never experienced furniture that blends form and function so effortlessly. The pieces arrived with a level of finish that surpasses high-end European brands.",
    rating: 5
  },
  {
    name: "Emma Roberts",
    role: "Homeowner",
    text: "Nivasa has redefined modern luxury for us. The sustainable materials combined with their stunning editorial aesthetic makes every single piece a beautiful conversation starter.",
    rating: 5
  }
];

function Testimonials() {
  return (
    <div className='w-full px-4 sm:px-8 lg:px-16 py-20 md:py-32 bg-[#f9f8f6]'>
      <div className='max-w-[1400px] mx-auto flex flex-col items-center'>
        
        <div className='text-center mb-16 md:mb-20'>
          <h2 
            className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 mb-6'
            style={{ fontFamily: '"Inter", sans-serif' }}
          >
            Words from our clients
          </h2>
          <p className='text-neutral-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed'>
            Discover how our curated pieces are transforming homes and living spaces with effortless elegance and uncompromising quality.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 w-full'>
          {testimonials.map((t, i) => (
            <div key={i} className='bg-white p-8 md:p-10 flex flex-col items-start text-left shadow-[0_4px_30px_rgba(0,0,0,0.02)] transition-transform duration-300 hover:-translate-y-2'>
              <div className='flex gap-1 mb-6 text-[#a77348]'>
                {[...Array(t.rating)].map((_, j) => (
                  <FaStar key={j} className='w-4 h-4' />
                ))}
              </div>
              <p className='text-neutral-700 text-base lg:text-xl leading-relaxed mb-10 italic flex-1 font-medium' style={{ fontFamily: '"Cormorant Garamond", serif' }}>
                "{t.text}"
              </p>
              <div>
                <h4 className='text-neutral-900 font-bold tracking-widest text-xs uppercase mb-1.5'>{t.name}</h4>
                <p className='text-neutral-400 text-[10px] sm:text-xs font-semibold tracking-wider uppercase'>{t.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Testimonials;
