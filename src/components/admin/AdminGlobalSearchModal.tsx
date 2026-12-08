import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { mockUsers } from '../../data/mockUsers';
import {
  Search,
  X,
  Users,
  Briefcase,
  Wrench,
  Calendar,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Tag
} from 'lucide-react';
interface AdminGlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminGlobalSearchModal: React.FC<AdminGlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'users' | 'providers' | 'services' | 'bookings' | 'complaints'>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const { providers, bookings, complaints, categories } = useData();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) {
      return {
        users: [],
        providers: [],
        services: [],
        bookings: [],
        complaints: []
      };
    }

    const matchedUsers = mockUsers.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.phone?.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedProviders = providers.filter(p =>
      p.businessName.toLowerCase().includes(q) ||
      p.ownerName.toLowerCase().includes(q) ||
      p.city?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedServices = categories.flatMap(c =>
      (c.serviceTypes || []).filter(st => st.name.toLowerCase().includes(q)).map(st => ({
        service: st.name,
        category: c.name
      }))
    ).slice(0, 4);

    const matchedBookings = bookings.filter(b =>
      b.bookingCode.toLowerCase().includes(q) ||
      b.customerName.toLowerCase().includes(q) ||
      b.providerName.toLowerCase().includes(q) ||
      b.serviceName.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedComplaints = complaints.filter(c =>
      c.bookingCode?.toLowerCase().includes(q) ||
      c.customerName?.toLowerCase().includes(q) ||
      c.reason?.toLowerCase().includes(q)
    ).slice(0, 4);

    return {
      users: matchedUsers,
      providers: matchedProviders,
      services: matchedServices,
      bookings: matchedBookings,
      complaints: matchedComplaints
    };
  }, [q, providers, bookings, complaints, categories]);

  if (!isOpen) return null;

  const totalResultsCount =
    results.users.length +
    results.providers.length +
    results.services.length +
    results.bookings.length +
    results.complaints.length;

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in">
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[80vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search users, providers, bookings, complaints, services..."
            className="w-full text-sm font-medium bg-transparent border-none focus:outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10px] uppercase font-bold text-slate-400 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded-md">
            ESC
          </span>
        </div>

        {/* Filters Tabs */}
        {query && (
          <div className="flex items-center gap-1.5 px-4 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                activeTab === 'all'
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              All ({totalResultsCount})
            </button>
            <button
              onClick={() => setActiveTab('providers')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                activeTab === 'providers'
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Providers ({results.providers.length})
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                activeTab === 'bookings'
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Bookings ({results.bookings.length})
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                activeTab === 'users'
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Users ({results.users.length})
            </button>
            <button
              onClick={() => setActiveTab('complaints')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                activeTab === 'complaints'
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Disputes ({results.complaints.length})
            </button>
          </div>
        )}

        {/* Results Body */}
        <div className="overflow-y-auto flex-1 p-3 space-y-4">
          {!query ? (
            <div className="p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Quick System Search
                </p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  Type a provider name, booking code, phone number, customer name, or trade service.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap justify-center gap-1.5">
                <span className="text-[11px] text-slate-400 mr-1">Suggestions:</span>
                {['Abebe Electrical', 'BK-1001', 'Plumbing', 'Adama', 'Dispute'].map(s => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : totalResultsCount === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              No matching records found for "{query}". Try checking the spelling or search by code.
            </div>
          ) : (
            <div className="space-y-4 text-xs">
              {/* Providers */}
              {(activeTab === 'all' || activeTab === 'providers') && results.providers.length > 0 && (
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400 px-2 mb-1 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Providers ({results.providers.length})</span>
                  </div>
                  <div className="space-y-1">
                    {results.providers.map(p => (
                      <div
                        key={p.id}
                        onClick={() => handleSelect('/admin/providers')}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={p.avatar}
                            alt=""
                            className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                          />
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              {p.businessName || p.ownerName}
                              {p.isVerified && (
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                            </div>
                            <div className="text-slate-500 text-[11px]">
                              {p.category} · {p.city} · Rating: {p.rating} ★
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bookings */}
              {(activeTab === 'all' || activeTab === 'bookings') && results.bookings.length > 0 && (
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400 px-2 mb-1 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>Bookings ({results.bookings.length})</span>
                  </div>
                  <div className="space-y-1">
                    {results.bookings.map(b => (
                      <div
                        key={b.id}
                        onClick={() => handleSelect('/admin/bookings')}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <span>#{b.bookingCode}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                              {b.status}
                            </span>
                          </div>
                          <div className="text-slate-500 text-[11px]">
                            {b.serviceName} · Customer: {b.customerName} · Provider: {b.providerName}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 block">{b.city}</span>
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            Est. {b.estimatedBudget ? `ETB ${b.estimatedBudget}` : 'Flexible'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Users */}
              {(activeTab === 'all' || activeTab === 'users') && results.users.length > 0 && (
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400 px-2 mb-1 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-purple-600" />
                    <span>Users ({results.users.length})</span>
                  </div>
                  <div className="space-y-1">
                    {results.users.map(u => (
                      <div
                        key={u.id}
                        onClick={() => handleSelect('/admin/users')}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            {u.name}
                          </div>
                          <div className="text-slate-500 text-[11px]">
                            {u.email} · {u.phone} · Role: {u.role}
                          </div>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-md">
                          {u.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Complaints / Disputes */}
              {(activeTab === 'all' || activeTab === 'complaints') && results.complaints.length > 0 && (
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400 px-2 mb-1 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                    <span>Disputes & Inquiries ({results.complaints.length})</span>
                  </div>
                  <div className="space-y-1">
                    {results.complaints.map(c => (
                      <div
                        key={c.id}
                        onClick={() => handleSelect('/admin/complaints')}
                        className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            Dispute #{c.bookingCode} · {c.customerName}
                          </div>
                          <div className="text-slate-500 text-[11px] line-clamp-1">
                            {c.reason}
                          </div>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/40 px-2 py-0.5 rounded-md">
                          {c.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Services */}
              {(activeTab === 'all' || activeTab === 'services') && results.services.length > 0 && (
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400 px-2 mb-1 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-amber-500" />
                    <span>Service Catalog Matches</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {results.services.map(s => (
                      <div
                        key={`${s.category}-${s.service}`}
                        onClick={() => handleSelect('/admin/services')}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 cursor-pointer transition-colors"
                      >
                        <div className="font-bold text-slate-900 dark:text-white text-xs">
                          {s.service}
                        </div>
                        <div className="text-slate-500 text-[10px]">
                          Category: {s.category}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Search ETHIO SERVICEHUB database</span>
          <div className="flex items-center gap-2">
            <span>Press <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded font-semibold text-slate-600 dark:text-slate-300">ESC</kbd> to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
