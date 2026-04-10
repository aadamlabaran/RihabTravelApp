import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock3, ArrowRight } from 'lucide-react';

const packages = [
  {
    id: 1,
    title: 'VIP Umrah - Makkah',
    price: '₦1,500,000',
    days: '14 Days',
    location: 'Makkah, Saudi Arabia',
    img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    description: 'Premium Umrah package with hotel, transport, and guided support.',
  },
  {
    id: 2,
    title: 'Umrah - Madinah',
    price: '₦1,200,000',
    days: '10 Days',
    location: 'Madinah, Saudi Arabia',
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description: 'Comfortable Madinah package with premium planning and support.',
  },
  {
    id: 3,
    title: 'Dubai Luxury Escape',
    price: '₦850,000',
    days: '7 Days',
    location: 'Dubai, UAE',
    img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    description: 'Luxury Dubai experience with city tours and quality accommodation.',
  },
];

const PackageDetailsPage = () => {
  const { id } = useParams();
  const selectedPackage = packages.find((pkg) => pkg.id === Number(id));

  if (!selectedPackage) {
    return <div className="p-10 text-center text-xl font-bold">Package not found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[30px] bg-white shadow-lg">
        <img
          src={selectedPackage.img}
          alt={selectedPackage.title}
          className="h-[420px] w-full object-cover"
        />

        <div className="p-8">
          <h1 className="text-3xl font-black text-slate-950">{selectedPackage.title}</h1>

          <div className="mt-4 flex flex-wrap gap-6 text-sm font-semibold text-slate-600">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-sky-600" />
              {selectedPackage.location}
            </span>
            <span className="flex items-center gap-2">
              <Clock3 size={16} className="text-sky-600" />
              {selectedPackage.days}
            </span>
          </div>

          <p className="mt-6 text-base leading-8 text-slate-600">
            {selectedPackage.description}
          </p>

          <div className="mt-8 flex items-center justify-between">
            <p className="text-2xl font-black text-slate-950">{selectedPackage.price}</p>

            <Link
              to={`/booking/${selectedPackage.id}`}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-sky-600"
            >
              Book Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetailsPage;