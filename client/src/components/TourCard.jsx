import React from 'react';
import { Clock3, MapPin, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TourCard = ({ id, img, title, price, days, location, spotsLeft }) => {
  return (
    <div className="group overflow-hidden rounded-[30px] border border-white/70 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(14,165,233,0.14)]">
      <div className="relative h-72 overflow-hidden">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />

        <div className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-slate-800 shadow-sm backdrop-blur">
          {spotsLeft} Spots Left
        </div>

        <div className="absolute right-4 top-4 rounded-full bg-sky-600 px-4 py-2 text-sm font-black text-white shadow-lg">
          {price}
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="mb-2 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-sky-300" /> {location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock3 size={14} className="text-sky-300" /> {days}
            </span>
          </div>
          <h3 className="text-2xl font-black leading-tight text-white">{title}</h3>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-1 text-amber-500">
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
          </div>
          <p className="text-sm font-semibold text-slate-500">Premium Package</p>
        </div>

        <div className="flex gap-3">
          <Link
            to={`/package/${id}`}
            className="inline-flex flex-1 items-center justify-center rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
          >
            View Details
          </Link>

          <Link
            to={`/booking/${id}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
          >
            Book Now <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TourCard;