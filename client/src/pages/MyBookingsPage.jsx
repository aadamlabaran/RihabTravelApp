import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import {
  BadgeCheck,
  Ticket,
  CalendarDays,
  Armchair,
  Download,
  Wallet,
  UserCircle2,
} from 'lucide-react';
import TicketCard from '../components/ticket/TicketCard';
import generateTicketPDF from '../utils/generateTicketPDF';
import Navbar from '../components/Navbar';

const MyBookingsPage = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const ticketRef = useRef(null);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        const { data } = await API.get('/bookings/my');
        setBookings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [navigate, userInfo]);

  const handleDownload = async (booking) => {
    setSelectedBooking(booking);

    setTimeout(async () => {
      await generateTicketPDF(
        ticketRef,
        `${booking.fullName.replace(/\s+/g, '-').toLowerCase()}-ticket.pdf`
      );
    }, 300);
  };

  if (!userInfo) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 rounded-[30px] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-black text-slate-950">My Bookings</h1>
                <p className="mt-2 text-slate-600">
                  Manage your tickets, seats, and travel records.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <span className="rounded-full bg-sky-50 px-4 py-2 text-sky-700">
                  Role: {userInfo.role}
                </span>
                <span className="rounded-full bg-emerald-50 px-4 py-2 text-emerald-700">
                  Bookings: {userInfo.bookingsCount || 0}
                </span>
                <span className="rounded-full bg-amber-50 px-4 py-2 text-amber-700">
                  Commission: ₦{userInfo.commissionBalance || 0}
                </span>
              </div>
            </div>
          </div>

          {loading ? (
            <p className="text-sm font-semibold text-slate-600">Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <div className="rounded-[30px] bg-white p-8 text-center shadow-sm">
              <p className="text-slate-600">No bookings yet.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-xl font-black text-slate-950">
                        Package #{booking.packageId}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Booking ID: {booking._id}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-bold text-sky-700">
                      <BadgeCheck size={16} />
                      Confirmed
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-4">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-slate-700">
                        <UserCircle2 size={16} />
                        <span className="font-bold">Passenger</span>
                      </div>
                      <p className="text-sm text-slate-600">{booking.fullName}</p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-slate-700">
                        <CalendarDays size={16} />
                        <span className="font-bold">Travel Date</span>
                      </div>
                      <p className="text-sm text-slate-600">{booking.travelDate}</p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-slate-700">
                        <Armchair size={16} />
                        <span className="font-bold">Seat Number</span>
                      </div>
                      <p className="text-sm font-bold text-sky-700">{booking.seatNumber}</p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-slate-700">
                        <Wallet size={16} />
                        <span className="font-bold">Status</span>
                      </div>
                      <p className="text-sm text-slate-600 capitalize">{userInfo.role}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      onClick={() => handleDownload(booking)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
                    >
                      <Download size={16} />
                      Download Ticket PDF
                    </button>

                    <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:text-sky-700">
                      <Ticket size={16} />
                      Ticket Ready
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedBooking && (
            <div className="fixed left-[-9999px] top-0">
              <TicketCard
                ref={ticketRef}
                booking={selectedBooking}
                userInfo={userInfo}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookingsPage;