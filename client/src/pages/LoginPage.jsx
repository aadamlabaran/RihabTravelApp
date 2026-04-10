import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      setLoading(true);

      const { data } = await axios.post('http://localhost:5000/api/auth/login', formData);

      localStorage.setItem('userInfo', JSON.stringify(data));
      setSuccess('Login successful. Redirecting...');

      if (data.email?.toLowerCase() === 'rabiaelyakub@gmail.com') {
        setTimeout(() => navigate('/admin'), 1000);
      } else {
        setTimeout(() => navigate('/my-bookings'), 1000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] lg:grid-cols-2">
          <div className="hidden bg-slate-950 p-10 text-white lg:block">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-sky-300">
              <ShieldCheck size={14} />
              Secure Login
            </div>

            <h1 className="text-4xl font-black leading-tight">
              Continue your travel journey
            </h1>

            <p className="mt-5 max-w-lg text-base leading-8 text-slate-300">
              Login to manage bookings, select seats, track reservations, and access your tickets in one place.
            </p>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="mb-3 flex items-center gap-2 text-sky-300">
                <Ticket size={18} />
                <span className="font-bold">Why sign in?</span>
              </div>
              <ul className="space-y-3 text-sm leading-7 text-slate-300">
                <li>View and manage your bookings</li>
                <li>Select a seat or auto-generate one</li>
                <li>Download ticket PDF after booking</li>
                <li>Track your future travel rewards</li>
              </ul>
            </div>
          </div>

          <div className="p-8 sm:p-10">
            <div className="mb-8">
              <h2 className="text-3xl font-black text-slate-950">Login</h2>
              <p className="mt-2 text-slate-500">
                Enter your account details to continue.
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-600">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Email Address
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-4 transition focus-within:border-sky-500">
                  <Mail size={18} className="text-sky-600" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Password
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-4 transition focus-within:border-sky-500">
                  <Lock size={18} className="text-sky-600" />
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 text-sm font-bold text-white transition hover:bg-sky-600 disabled:opacity-70"
              >
                {loading ? 'Signing In...' : 'Login'}
                <ArrowRight size={18} />
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="font-bold text-sky-600 hover:text-sky-700">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;