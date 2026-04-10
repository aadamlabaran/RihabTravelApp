import React, { useMemo, useState } from 'react';
import {
  Menu,
  X,
  Phone,
  LogOut,
  LayoutDashboard,
  Ticket,
  UserPlus,
  LogIn,
  Plane,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const userInfo = useMemo(() => {
    const raw = localStorage.getItem('userInfo');
    return raw ? JSON.parse(raw) : null;
  }, []);

  const isAdmin = userInfo?.email?.toLowerCase() === 'rabiaelyakub@gmail.com';

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between rounded-[28px] border border-white/70 bg-white/85 px-4 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:px-6">
        <Link to="/" className="shrink-0">
          <Logo size={150} />
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="/#home"
            className="rounded-full px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          >
            Home
          </a>

          <a
            href="/#packages"
            className="rounded-full px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          >
            Packages
          </a>

          {!userInfo && (
            <a
              href="/#contact"
              className="rounded-full px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              Contact
            </a>
          )}

          {userInfo && !isAdmin && (
            <>
              <Link
                to="/my-bookings"
                className="rounded-full px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                My Bookings
              </Link>

              <Link
                to="/booking/1"
                className="rounded-full px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                Book Now
              </Link>
            </>
          )}

          {userInfo && isAdmin && (
            <Link
              to="/admin"
              className="rounded-full px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              Admin Dashboard
            </Link>
          )}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+2348056065101"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
          >
            <Phone size={16} />
            Call Us
          </a>

          {!userInfo ? (
            <>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
              >
                <LogIn size={16} />
                Login
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
              >
                <UserPlus size={16} />
                Register
              </Link>
            </>
          ) : (
            <>
              {isAdmin ? (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
                >
                  <LayoutDashboard size={16} />
                  Admin Portal
                </Link>
              ) : (
                <>
                  <Link
                    to="/my-bookings"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-600"
                  >
                    <Ticket size={16} />
                    My Bookings
                  </Link>

                  <Link
                    to="/booking/1"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
                  >
                    <Plane size={16} />
                    Book Now
                  </Link>
                </>
              )}

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          )}
        </div>

        <button
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="lg:hidden">
          <div className="mx-auto mt-3 max-w-7xl rounded-[28px] border border-white/70 bg-white/95 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.12)] backdrop-blur-xl">
            <div className="flex flex-col gap-2">
              <a
                href="/#home"
                onClick={() => setIsOpen(false)}
                className="rounded-2xl px-4 py-4 text-base font-black text-slate-800 transition hover:bg-slate-50"
              >
                Home
              </a>

              <a
                href="/#packages"
                onClick={() => setIsOpen(false)}
                className="rounded-2xl px-4 py-4 text-base font-black text-slate-800 transition hover:bg-slate-50"
              >
                Packages
              </a>

              {!userInfo && (
                <a
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl px-4 py-4 text-base font-black text-slate-800 transition hover:bg-slate-50"
                >
                  Contact
                </a>
              )}

              {userInfo && !isAdmin && (
                <>
                  <Link
                    to="/my-bookings"
                    onClick={() => setIsOpen(false)}
                    className="rounded-2xl px-4 py-4 text-base font-black text-slate-800 transition hover:bg-slate-50"
                  >
                    My Bookings
                  </Link>

                  <Link
                    to="/booking/1"
                    onClick={() => setIsOpen(false)}
                    className="rounded-2xl px-4 py-4 text-base font-black text-slate-800 transition hover:bg-slate-50"
                  >
                    Book Now
                  </Link>
                </>
              )}

              {userInfo && isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl px-4 py-4 text-base font-black text-slate-800 transition hover:bg-slate-50"
                >
                  Admin Portal
                </Link>
              )}
            </div>

            <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4">
              {!userInfo ? (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-bold text-slate-700"
                  >
                    <LogIn size={18} />
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-4 text-sm font-bold text-white"
                  >
                    <UserPlus size={18} />
                    Register
                  </Link>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-4 text-sm font-bold text-red-600"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;