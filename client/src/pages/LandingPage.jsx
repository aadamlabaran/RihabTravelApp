import React from 'react';
import {
  MapPin,
  Star,
  Search,
  ArrowRight,
  ShieldCheck,
  Plane,
  BadgeCheck,
} from 'lucide-react';

const tours = [
  {
    id: 1,
    title: 'Luxury Dubai City Tour',
    price: '$1,200',
    rating: 4.9,
    location: 'Dubai, UAE',
    img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Safari Adventure - Kenya',
    price: '$2,500',
    rating: 4.8,
    location: 'Nairobi, Kenya',
    img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Maldives Paradise Resort',
    price: '$3,800',
    rating: 5.0,
    location: 'Maldives',
    img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
  },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_35%),linear-gradient(to_bottom,_#eff6ff,_#f8fafc)]" />
        <div className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-300/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-sky-700 shadow-sm backdrop-blur">
              <BadgeCheck size={14} />
              Premium Travel Experience
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Explore the world with
              <span className="block bg-gradient-to-r from-sky-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                confidence and style.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Professional travel and tour management for luxury escapes, guided adventures,
              and unforgettable destinations around the world.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#destinations"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-sky-600"
              >
                Explore Packages <ArrowRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
              >
                Contact Us
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                  <Plane size={18} />
                </div>
                <h3 className="font-black text-slate-900">Easy Booking</h3>
                <p className="mt-1 text-sm text-slate-600">Fast and modern reservation process.</p>
              </div>

              <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck size={18} />
                </div>
                <h3 className="font-black text-slate-900">Trusted Service</h3>
                <p className="mt-1 text-sm text-slate-600">Professional support from start to finish.</p>
              </div>

              <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <Star size={18} />
                </div>
                <h3 className="font-black text-slate-900">Top Rated</h3>
                <p className="mt-1 text-sm text-slate-600">Curated destinations clients love.</p>
              </div>
            </div>

            <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-3 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <div className="grid gap-3 md:grid-cols-[1fr_auto]">
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4">
                  <Search className="text-sky-600" size={20} />
                  <input
                    type="text"
                    placeholder="Where to next?"
                    className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>

                <button className="rounded-2xl bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-sky-600">
                  Search Now
                </button>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-10 hidden h-28 w-28 rounded-full bg-sky-200/40 blur-2xl sm:block" />
            <div className="absolute -right-8 bottom-10 hidden h-28 w-28 rounded-full bg-emerald-200/40 blur-2xl sm:block" />

            <div className="overflow-hidden rounded-[34px] border border-white/70 bg-white p-3 shadow-[0_20px_70px_rgba(15,23,42,0.10)]">
              <div className="relative overflow-hidden rounded-[28px]">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
                  alt="Travel destination"
                  className="h-[520px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />

                <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-4">
                  <div className="rounded-2xl bg-white/90 px-4 py-3 backdrop-blur">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Featured Trip
                    </p>
                    <p className="mt-1 text-sm font-black text-slate-950">Luxury Island Escape</p>
                  </div>

                  <div className="rounded-2xl bg-slate-950/85 px-4 py-3 text-white backdrop-blur">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                      Availability
                    </p>
                    <p className="mt-1 text-sm font-black">Limited Slots</p>
                  </div>
                </div>

                <div className="absolute bottom-5 left-5 right-5 rounded-[28px] bg-white/92 p-5 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Travel with confidence
                  </p>
                  <h3 className="mt-2 text-xl font-black text-slate-950">
                    Discover premium destinations with a refined booking experience
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Luxury stays, curated experiences, and smooth planning for your next trip.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section
        id="destinations"
        className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8"
      >
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-sky-600">
              Popular Destinations
            </p>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Handpicked tours for unforgettable experiences
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Browse premium tour packages crafted for leisure, luxury, and adventure.
            </p>
          </div>

          <a
            href="#"
            className="inline-flex items-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
          >
            View All
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="group overflow-hidden rounded-[30px] border border-white/70 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(14,165,233,0.14)]"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={tour.img}
                  alt={tour.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />

                <div className="absolute right-4 top-4 rounded-full bg-sky-600 px-4 py-2 text-sm font-black text-white shadow-lg">
                  {tour.price}
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
                    <MapPin size={14} className="text-sky-300" />
                    {tour.location}
                  </p>
                  <h3 className="text-2xl font-black leading-tight text-white">
                    {tour.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={16} fill="currentColor" />
                    <span className="ml-1 text-sm font-bold text-slate-700">
                      {tour.rating}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-slate-500">
                    Premium Tour
                  </span>
                </div>

                <button className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-sky-600">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;