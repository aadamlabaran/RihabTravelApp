import React from 'react';
import { Star, Quote, BadgeCheck } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Amina Yusuf',
    role: 'Umrah Traveler',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    text: 'The entire booking process was smooth, professional, and very reassuring. From the first message to the final travel preparations, everything felt premium and well organized.',
  },
  {
    id: 2,
    name: 'Musa Ibrahim',
    role: 'Family Tour Client',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5,
    text: 'Rihab Travels gave us a truly excellent experience. Their communication was fast, their package details were clear, and the support throughout the trip was outstanding.',
  },
  {
    id: 3,
    name: 'Khadija Bello',
    role: 'Dubai Package Client',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
    text: 'I loved the professionalism and the quality of service. The website looked modern, and the real experience matched it. I would confidently recommend them to others.',
  },
];

const Testimonials = () => {
  return (
    <section className="bg-sky-50/70 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-sky-600">
            Testimonials
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            What our clients say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Real feedback from travelers who trusted us for Umrah, tours, and luxury travel experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-[28px] border border-white/70 bg-white p-7 shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(14,165,233,0.12)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>

                <div className="rounded-full bg-sky-50 p-2 text-sky-600">
                  <Quote size={16} />
                </div>
              </div>

              <p className="mb-6 text-sm leading-7 text-slate-600">
                “{item.text}”
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-sky-100"
                />

                <div>
                  <h3 className="text-base font-black text-slate-950">
                    {item.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                    <span>{item.role}</span>
                    <BadgeCheck size={14} className="text-sky-600" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;