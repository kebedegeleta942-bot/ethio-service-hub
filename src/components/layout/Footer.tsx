import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🇪🇹</span>
              <span className="text-lg font-extrabold text-white tracking-tight">
                ETHIO SERVICEHUB
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Ethiopia's premier marketplace connecting households and businesses with certified local trade professionals, technicians, and everyday services. Starting in Adama, scaling across Ethiopia.
            </p>
            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Adama Regional Operations: Kebele 02, Posta Bet Commercial Corridor, Oromia</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>+251 22 111 8899 / +251 91 100 0001</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>support@ethioservicehub.com</span>
              </div>
            </div>
          </div>

          {/* Popular Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Popular Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/services/electrical" className="hover:text-emerald-400 transition-colors">
                  Electrical Services
                </Link>
              </li>
              <li>
                <Link to="/services/plumbing" className="hover:text-emerald-400 transition-colors">
                  Plumbing & Pipe Repair
                </Link>
              </li>
              <li>
                <Link to="/services/cleaning" className="hover:text-emerald-400 transition-colors">
                  Cleaning & Housekeeping
                </Link>
              </li>
              <li>
                <Link to="/services/phone-repair" className="hover:text-emerald-400 transition-colors">
                  Phone & Tech Repair
                </Link>
              </li>
              <li>
                <Link to="/services/automotive" className="hover:text-emerald-400 transition-colors">
                  Automotive Diagnostics
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-emerald-500 font-semibold hover:underline">
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Cities */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Service Areas
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-white font-medium">Adama (Main Launch Hub)</span>
              </li>
              <li>
                <span className="text-slate-400">Addis Ababa</span>
              </li>
              <li>
                <span className="text-slate-400">Bishoftu</span>
              </li>
              <li>
                <span className="text-slate-400">Hawassa</span>
              </li>
              <li>
                <span className="text-slate-400">Jimma</span>
              </li>
              <li>
                <span className="text-slate-400">Dire Dawa</span>
              </li>
              <li>
                <span className="text-slate-400">Bahir Dar</span>
              </li>
            </ul>
          </div>

          {/* Platform & Trust */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/how-it-works" className="hover:text-emerald-400 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/become-provider" className="hover:text-emerald-400 transition-colors">
                  Join as a Provider
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">
                  About ServiceHub
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition-colors">
                  Help & Contact
                </Link>
              </li>
              <li>
                <div className="flex items-center gap-1.5 text-emerald-400 pt-2 font-medium">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Verified Credentials</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500">
            © {new Date().getFullYear()} ETHIO SERVICEHUB. All rights reserved. Built for Ethiopian local enterprise.
          </p>
          <div className="flex items-center gap-6 text-slate-500">
            <span>Prices in ETB</span>
            <span>·</span>
            <span>English / Afaan Oromoo / አማርኛ</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
