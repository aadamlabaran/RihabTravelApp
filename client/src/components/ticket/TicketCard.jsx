import React from 'react';
import { CalendarDays, Armchair, Ticket, User, MapPin, BadgeCheck } from 'lucide-react';

const packageMap = {
  1: {
    title: 'VIP Umrah - Makkah',
    location: 'Makkah, Saudi Arabia',
  },
  2: {
    title: 'Umrah - Madinah',
    location: 'Madinah, Saudi Arabia',
  },
  3: {
    title: 'Dubai Luxury Escape',
    location: 'Dubai, UAE',
  },
};

const TicketCard = React.forwardRef(({ booking, userInfo }, ref) => {
  const selectedPackage = packageMap[booking.packageId] || {
    title: `Package #${booking.packageId}`,
    location: 'Destination not available',
  };

  return (
    <div
      ref={ref}
      className="mx-auto w-full max-w-3xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl"
    >
      <div className="bg-slate-950 px-6 py-6 text-white">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
              Rihab Travel and Tour Ltd
            </p>
            <h2 className="mt-2 text-3xl font-black">Travel Ticket</h2>
            <p className="mt-2 text-sm text-slate-300">
              Premium booking confirmation slip
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm">
            <div className="mb-1 flex items-center gap-2">
              <BadgeCheck size={16} className="text-emerald-400" />
              <span className="font-bold">Confirmed</span>
            </div>
            <p className="text-slate-300">Booking ID: {booking._id}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-slate-700">
              <Ticket size={16} className="text-sky-600" />
              <span className="font-bold">Package</span>
            </div>
            <p className="text-base font-black text-slate-950">{selectedPackage.title}</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
              <MapPin size={14} className="text-sky-600" />
              {selectedPackage.location}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-slate-700">
              <User size={16} className="text-sky-600" />
              <span className="font-bold">Passenger</span>
            </div>
            <p className="text-base font-semibold text-slate-900">{booking.fullName}</p>
            <p className="mt-1 text-sm text-slate-600">{booking.email}</p>
            <p className="mt-1 text-sm text-slate-600">{booking.phone}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-slate-700">
              <CalendarDays size={16} className="text-sky-600" />
              <span className="font-bold">Travel Date</span>
            </div>
            <p className="text-base font-semibold text-slate-900">{booking.travelDate}</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-slate-700">
              <Armchair size={16} className="text-sky-600" />
              <span className="font-bold">Seat Number</span>
            </div>
            <p className="text-2xl font-black text-sky-700">{booking.seatNumber}</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-slate-700">
              <BadgeCheck size={16} className="text-sky-600" />
              <span className="font-bold">Account Status</span>
            </div>
            <p className="text-base font-semibold capitalize text-slate-900">
              {userInfo?.role || 'user'}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-dashed border-slate-300 px-6 py-5">
        <p className="text-center text-xs font-medium leading-6 text-slate-500">
          Please present this ticket during travel confirmation. Keep your booking ID safe for support and ticket verification.
        </p>
      </div>
    </div>
  );
});

TicketCard.displayName = 'TicketCard';

export default TicketCard;