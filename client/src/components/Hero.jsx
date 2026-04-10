import React from 'react';
import {
  Search,
  MapPin,
  Calendar,
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  Plane,
} from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pt-14"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[760px] bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_35%),linear-gradient(to_bottom,_#eff6ff,_#f8fafc)]" />
      <div className="absolute left-1/2 top-28 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-300/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-sky-700 shadow-sm backdrop-blur">
            <BadgeCheck size={14} /> Trusted Umrah & Travel Brand
          </div>

          <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Premium travel experiences,
            <span className="block bg-gradient-to-r from-sky-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              planned with elegance.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Discover premium Umrah packages, family tours, and luxury destinations with a
            booking experience that feels modern, clear, and trustworthy.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-sky-600"
            >
              Explore Packages <ArrowRight size={18} />
            </a>
            <a
              href="https://wa.me/2348056065101"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                <Plane size={18} />
              </div>
              <h3 className="font-black text-slate-900">Easy Booking</h3>
              <p className="mt-1 text-sm text-slate-600">Simple and fast reservation flow.</p>
            </div>

            <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <BadgeCheck size={18} />
              </div>
              <h3 className="font-black text-slate-900">Trusted Service</h3>
              <p className="mt-1 text-sm text-slate-600">Clear offers and guided support.</p>
            </div>

            <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <Calendar size={18} />
              </div>
              <h3 className="font-black text-slate-900">Flexible Plans</h3>
              <p className="mt-1 text-sm text-slate-600">Packages for different travel needs.</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 top-10 hidden h-32 w-32 rounded-full bg-sky-200/40 blur-2xl sm:block" />
          <div className="absolute -right-8 bottom-10 hidden h-32 w-32 rounded-full bg-emerald-200/40 blur-2xl sm:block" />

          <div className="relative overflow-hidden rounded-[34px] border border-white/70 bg-white p-3 shadow-[0_20px_70px_rgba(15,23,42,0.10)]">
            <div className="relative overflow-hidden rounded-[28px]">
              <img
                src="https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=80"
                alt="Premium travel destination"
                className="h-[540px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

              <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-4">
                <div className="rounded-2xl bg-white/90 px-4 py-3 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Featured Destination
                  </p>
                  <p className="mt-1 text-sm font-black text-slate-950">
                    Makkah Premium Experience
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-950/85 px-4 py-3 text-white backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    Availability
                  </p>
                  <p className="mt-1 text-sm font-black">Limited Slots</p>
                </div>
              </div>

              <div className="absolute bottom-5 left-5 right-5 rounded-[28px] bg-white/92 p-5 backdrop-blur">
                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Quick Search
                    </p>
                    <h3 className="mt-2 text-xl font-black text-slate-950">
                      Find your next package in a premium way
                    </h3>
                  </div>

                  <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600">
                    <Search size={18} /> Search
                  </button>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <label className="mb-1 block text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">
                      Destination
                    </label>
                    <div className="flex items-center gap-2 text-slate-700">
                      <MapPin size={16} className="text-sky-600" />
                      <input
                        type="text"
                        placeholder="Makkah, Madinah, Dubai"
                        className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <label className="mb-1 block text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">
                      Travel Date
                    </label>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Calendar size={16} className="text-sky-600" />
                      <input
                        type="text"
                        placeholder="Choose preferred dates"
                        className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;