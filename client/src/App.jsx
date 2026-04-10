import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import InstallBanner from './components/InstallBanner';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Process from './components/Process';
import TourCard from './components/TourCard';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PackageDetailsPage from './pages/PackageDetailsPage';
import BookingPage from './pages/BookingPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AdminPage from './pages/AdminPage';
import { MessageCircle } from 'lucide-react';

function HomePage() {
  const premiumPackages = [
    {
      id: 1,
      title: 'VIP Umrah - Makkah',
      price: '₦1,500,000',
      days: '14 Days',
      location: 'Makkah, Saudi Arabia',
      spotsLeft: '4',
      img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 2,
      title: 'Umrah - Madinah',
      price: '₦1,200,000',
      days: '10 Days',
      location: 'Madinah, Saudi Arabia',
      spotsLeft: '6',
      img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 3,
      title: 'Dubai Luxury Escape',
      price: '₦850,000',
      days: '7 Days',
      location: 'Dubai, UAE',
      spotsLeft: '2',
      img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-sky-600 selection:text-white">
      <InstallBanner />
      <Navbar />

      <main>
        <Hero />

        <div className="relative z-20 -mt-6 mb-6 sm:-mt-8 sm:mb-10">
          <Categories />
        </div>

        <Process />

        <section
          id="packages"
          className="mx-auto mb-24 mt-6 max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-sky-600">
                Exclusive Itineraries
              </p>
              <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                Curated travel packages with premium presentation
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
                Discover trusted Umrah plans, guided tours, and luxury escapes
                designed for comfort, clarity, and smooth booking.
              </p>
            </div>

            <a
              href="#contact"
              className="hidden rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 md:inline-flex"
            >
              Request Custom Plan
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {premiumPackages.map((pkg) => (
              <TourCard key={pkg.id} {...pkg} />
            ))}
          </div>
        </section>

        <Features />
        <Testimonials />
      </main>

      <Footer />
      <BottomNav />

      <a
        href="https://wa.me/2348056065101"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-24 right-6 z-50 flex items-center justify-center rounded-full bg-[#25D366] p-4 text-white shadow-2xl transition-transform hover:scale-110 md:bottom-8"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/package/:id" element={<PackageDetailsPage />} />
        <Route path="/booking/:id" element={<BookingPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;