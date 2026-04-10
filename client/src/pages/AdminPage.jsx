import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import {
  Users,
  Ticket,
  ShieldCheck,
  Search,
  Wallet,
  CalendarDays,
} from 'lucide-react';
import Navbar from '../components/Navbar';

const AdminPage = () => {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userInfo || userInfo.email?.toLowerCase() !== 'rabiaelyakub@gmail.com') {
      navigate('/login');
      return;
    }

    const fetchAllBookings = async () => {
      try {
        const { data } = await API.get('/bookings');
        setBookings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllBookings();
  }, [navigate, userInfo]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const q = search.toLowerCase();
      return (
        booking.fullName?.toLowerCase().includes(q) ||
        booking.email?.toLowerCase().includes(q) ||
        booking.seatNumber?.toLowerCase().includes(q) ||
        String(booking.packageId).includes(q)
      );
    });
  }, [bookings, search]);

  const totalBookings = bookings.length;
  const totalAgents = bookings.filter((b) => b.user?.role === 'agent').length;
  const totalAdmins = bookings.filter((b) => b.user?.role === 'admin').length;
  const totalUsers = new Set(bookings.map((b) => b.email)).size;

  if (!userInfo || userInfo.email?.toLowerCase() !== 'rabiaelyakub@gmail.com') {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 rounded-[30px] bg-slate-950 p-8 text-white shadow-lg">
            <h1 className="text-3xl font-black">Admin Portal</h1>
            <p className="mt-2 text-slate-300">
              Manage users, bookings, and travel activity.
            </p>
          </div>

          <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <div className="mb-3 inline-flex rounded-2xl bg-sky-50 p-3 text-sky-600">
                <Ticket size={22} />
              </div>
              <h3 className="text-2xl font-black text-slate-950">{totalBookings}</h3>
              <p className="text-sm text-slate-500">Total Bookings</p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <div className="mb-3 inline-flex rounded-2xl bg-emerald-50 p-3 text-emerald-600">
                <Users size={22} />
              </div>
              <h3 className="text-2xl font-black text-slate-950">{totalUsers}</h3>
              <p className="text-sm text-slate-500">Unique Customers</p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <div className="mb-3 inline-flex rounded-2xl bg-amber-50 p-3 text-amber-600">
                <Wallet size={22} />
              </div>
              <h3 className="text-2xl font-black text-slate-950">{totalAgents}</h3>
              <p className="text-sm text-slate-500">Agent Bookings</p>
            </div>

            <div className="rounded-[24px] bg-white p-5 shadow-sm">
              <div className="mb-3 inline-flex rounded-2xl bg-violet-50 p-3 text-violet-600">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-2xl font-black text-slate-950">{totalAdmins}</h3>
              <p className="text-sm text-slate-500">Admin Records</p>
            </div>
          </div>

          <div className="mb-6 rounded-[24px] bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3">
              <Search size={18} className="text-sky-600" />
              <input
                type="text"
                placeholder="Search by name, email, package, or seat"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent outline-none"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm">
            {loading ? (
              <div className="p-6 text-sm font-semibold text-slate-600">
                Loading admin data...
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-4 py-4 font-bold">User</th>
                      <th className="px-4 py-4 font-bold">Email</th>
                      <th className="px-4 py-4 font-bold">Role</th>
                      <th className="px-4 py-4 font-bold">Package</th>
                      <th className="px-4 py-4 font-bold">Seat</th>
                      <th className="px-4 py-4 font-bold">Travel Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map((booking) => (
                      <tr key={booking._id} className="border-t border-slate-100">
                        <td className="px-4 py-4 font-medium text-slate-800">{booking.fullName}</td>
                        <td className="px-4 py-4 text-slate-600">{booking.email}</td>
                        <td className="px-4 py-4 capitalize text-slate-600">
                          {booking.user?.role || 'user'}
                        </td>
                        <td className="px-4 py-4 text-slate-600">#{booking.packageId}</td>
                        <td className="px-4 py-4 font-bold text-sky-700">{booking.seatNumber}</td>
                        <td className="px-4 py-4 text-slate-600">
                          <span className="inline-flex items-center gap-2">
                            <CalendarDays size={14} />
                            {booking.travelDate}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredBookings.length === 0 && (
                  <div className="p-6 text-center text-sm font-semibold text-slate-500">
                    No matching bookings found.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;