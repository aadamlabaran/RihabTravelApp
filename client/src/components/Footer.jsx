import React from 'react';
import {
  Phone,
  MessageCircle,
  Globe,
  Music2,
  ArrowRight,
  ShieldCheck,
  Mail,
  MapPin,
} from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-slate-800 bg-slate-950 pb-28 pt-20 text-slate-300 md:pb-12"
    >
      <div className="absolute left-1/2 top-0 h-36 w-3/4 -translate-x-1/2 bg-sky-500/15 blur-[100px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-flex rounded-3xl bg-white p-3 shadow-lg">
            <Logo size={170} />
          </div>

          <p className="mt-6 max-w-md text-sm leading-8 text-slate-400">
            Rihab Travels delivers a polished booking experience for Umrah, guided tours,
            and luxury trips with clear communication, trusted service, and premium
            presentation.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-bold text-sky-300">
            <ShieldCheck size={18} /> Fully Licensed & Trusted
          </div>
        </div>

        <div className="lg:col-span-3">
          <h4 className="mb-6 text-base font-bold tracking-wide text-white">
            Support & Contact
          </h4>

          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 text-sky-400" />
              <span>
                +234 703 588 8016 <br />
                +234 803 042 3439 <br />
                +234 805 606 5101
              </span>
            </li>

            <li className="flex items-center gap-3 border-t border-slate-800 pt-4">
              <MessageCircle size={18} className="text-[#25D366]" />
              <span>WhatsApp: +234 805 606 5101</span>
            </li>

            <li className="flex items-center gap-3 border-t border-slate-800 pt-4">
              <Mail size={18} className="text-sky-400" />
              <span>hello@rihabtravels.com</span>
            </li>

            <li className="flex items-center gap-3 border-t border-slate-800 pt-4">
              <MapPin size={18} className="text-sky-400" />
              <span>Nigeria</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="mb-6 text-base font-bold tracking-wide text-white">
            Quick Links
          </h4>

          <ul className="space-y-4 text-sm">
            <li>
              <a href="#home" className="transition hover:text-sky-300">
                Home
              </a>
            </li>
            <li>
              <a href="#packages" className="transition hover:text-sky-300">
                Packages
              </a>
            </li>
            <li>
              <a href="#services" className="transition hover:text-sky-300">
                Services
              </a>
            </li>
            <li>
              <a href="#about" className="transition hover:text-sky-300">
                About
              </a>
            </li>
            <li>
              <a href="#privacy" className="transition hover:text-sky-300">
                Privacy Policy
              </a>
            </li>
          </ul>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="#social-1"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition hover:bg-sky-600 hover:text-white"
            >
              <Globe size={18} />
            </a>

            <a
              href="#social-2"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600 hover:text-white"
            >
              <Globe size={18} />
            </a>

            <a
              href="#social-3"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition hover:bg-white hover:text-black"
            >
              <Music2 size={18} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h4 className="mb-6 text-base font-bold tracking-wide text-white">
            Exclusive Offers
          </h4>

          <p className="mb-4 text-sm text-slate-400">
            Subscribe to receive premium travel updates and selected package offers.
          </p>

          <div className="flex items-center rounded-2xl border border-slate-700 bg-slate-900 p-1 transition-colors focus-within:border-sky-400">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-transparent px-4 text-sm text-white outline-none placeholder:text-slate-500"
            />
            <button className="rounded-xl bg-sky-600 p-3 text-white transition hover:bg-sky-500">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-slate-800 px-6 pt-8 text-center md:flex-row">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Rihab Travel and Tour Ltd. All rights reserved.
        </p>
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
          Powered by CodenTix
        </p>
      </div>
    </footer>
  );
};

export default Footer;