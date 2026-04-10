import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SeatSelector from '../components/booking/SeatSelector';
import BookingForm from '../components/booking/BookingForm';
import API from '../services/api';
import Navbar from '../components/Navbar';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const userInfo = useMemo(() => {
    const raw = localStorage.getItem('userInfo');
    return raw ? JSON.parse(raw) : null;
  }, []);

  const [selectedSeat, setSelectedSeat] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fullName: userInfo?.name || '',
    email: userInfo?.email || '',
    phone: '',
    travelDate: '',
    specialRequests: '',
  });

  if (!userInfo) {
    navigate('/login');
    return null;
  }

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      setLoading(true);

      const { data } = await API.post('/bookings', {
        packageId: Number(id),
        ...formData,
        seatNumber: selectedSeat,
      });

      if (data.updatedUser) {
        const oldUser = JSON.parse(localStorage.getItem('userInfo'));
        localStorage.setItem(
          'userInfo',
          JSON.stringify({
            ...oldUser,
            ...data.updatedUser,
          })
        );
      }

      setMessage(`Booking successful. Your seat is ${data.booking.seatNumber}.`);

      setTimeout(() => {
        navigate('/my-bookings');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-950">Complete Your Booking</h1>
            <p className="mt-2 text-slate-600">
              Select a seat manually or generate one automatically.
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-600">
              {message}
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-2">
            <SeatSelector
              selectedSeat={selectedSeat}
              setSelectedSeat={setSelectedSeat}
            />

            <div>
              <BookingForm
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                selectedSeat={selectedSeat}
              />

              {loading && (
                <p className="mt-3 text-sm font-semibold text-sky-600">
                  Submitting booking...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;