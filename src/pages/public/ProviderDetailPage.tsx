import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { BookingRequestModal } from '../../components/booking/BookingRequestModal';
import { RatingStars } from '../../components/common/RatingStars';
import { Button } from '../../components/common/Button';
import {
  ShieldCheck,
  MapPin,
  Calendar,
  Briefcase,
  Clock,
  Phone,
  Mail,
  Heart,
  MessageSquare,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export const ProviderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { providers, reviews, toggleFavoriteProvider } = useData();
  const { user } = useAuth();
  const { formatCurrency, t } = useLanguage();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'portfolio' | 'reviews' | 'about'>('overview');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(undefined);

  const provider = providers.find(p => p.id === id) || providers[0];
  const providerReviews = reviews.filter(r => r.providerId === provider.id && r.status !== 'hidden');

  // Rating distribution calculations
  const totalReviews = providerReviews.length || 1;
  const ratingCounts = {
    5: providerReviews.filter(r => r.rating === 5).length,
    4: providerReviews.filter(r => r.rating === 4).length,
    3: providerReviews.filter(r => r.rating === 3).length,
    2: providerReviews.filter(r => r.rating === 2).length,
    1: providerReviews.filter(r => r.rating === 1).length
  };

  const handleStartBooking = (serviceId?: string) => {
    setPreselectedServiceId(serviceId);
    setBookingModalOpen(true);
  };

  const handleSendMessage = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/dashboard/messages');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left">
      {/* Back button */}
      <Link
        to="/providers"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Providers</span>
      </Link>

      {/* Provider Header Card (Section 20) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative">
              <img
                src={provider.avatar}
                alt={provider.businessName}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-emerald-500/20 shadow-md"
                referrerPolicy="no-referrer"
              />
              {provider.isVerified && (
                <div
                  className="absolute -bottom-2 -right-2 bg-emerald-600 text-white rounded-full p-1 shadow-md"
                  title="Verified Business"
                >
                  <ShieldCheck className="w-5 h-5" />
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {provider.businessName}
                </h1>
                {provider.isVerified && (
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Provider
                  </span>
                )}
              </div>

              {/* Clean unboxed metadata */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex-wrap">
                <span className="font-semibold text-slate-800 dark:text-slate-200">{provider.ownerName}</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{provider.category.replace('-', ' ')}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {provider.city} ({provider.serviceAreas[0]})
                </span>
              </div>

              {/* Quantitative Metrics */}
              <div className="flex items-center gap-4 text-xs pt-1 flex-wrap">
                <div className="flex items-center gap-1 text-slate-900 dark:text-white font-bold">
                  <RatingStars rating={provider.rating} size="sm" />
                  <span className="tabular-nums ml-1">{provider.rating.toFixed(1)}</span>
                  <span className="text-slate-400 font-normal">({provider.reviewCount} reviews)</span>
                </div>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                <span className="text-slate-600 dark:text-slate-300">
                  <strong className="tabular-nums">{provider.completedJobs}</strong> jobs completed
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                <span className="text-slate-600 dark:text-slate-300">
                  <strong className="tabular-nums">{provider.yearsOfExperience}</strong> years experience
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 w-full md:w-auto shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
            <div className="text-left md:text-right hidden sm:block">
              <span className="text-[11px] text-slate-400 block">Estimated Starting Rate</span>
              <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                {formatCurrency(provider.startingPrice)}
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block font-semibold">
                Final agreed on-site
              </span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => toggleFavoriteProvider(provider.id)}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                aria-label="Save provider"
              >
                <Heart
                  className={`w-5 h-5 ${
                    provider.isFavorite ? 'fill-rose-500 text-rose-500' : ''
                  }`}
                />
              </button>

              <Button
                variant="outline"
                size="md"
                onClick={handleSendMessage}
                leftIcon={<MessageSquare className="w-4 h-4" />}
              >
                Message
              </Button>

              <Button
                variant="primary"
                size="md"
                className="flex-1 sm:flex-none"
                onClick={() => handleStartBooking()}
              >
                Request Service
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Section 21) */}
        <div className="mt-8 border-b border-slate-200 dark:border-slate-800 flex items-center gap-6 overflow-x-auto text-sm font-semibold">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'services', label: `Services (${provider.services.length})` },
            { id: 'portfolio', label: `Portfolio (${provider.portfolio.length})` },
            { id: 'reviews', label: `Reviews (${providerReviews.length})` },
            { id: 'about', label: 'About Provider' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: OVERVIEW (Section 22) */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Service Description & Specialty
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {provider.bio}
              </p>
              <div className="pt-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Specialties
                </span>
                <div className="flex flex-wrap gap-2">
                  {provider.specialties.map(spec => (
                    <span
                      key={spec}
                      className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick service catalog */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Offered Services
                </h3>
                <button
                  onClick={() => setActiveTab('services')}
                  className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  View all services →
                </button>
              </div>

              <div className="space-y-3">
                {provider.services.map(srv => (
                  <div
                    key={srv.id}
                    className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{srv.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{srv.description}</p>
                      <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
                        <span>Duration: {srv.estimatedDuration}</span>
                        <span>·</span>
                        <span className="capitalize">{srv.pricingType} price</span>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                        {formatCurrency(srv.startingPrice)}
                      </span>
                      <Button size="sm" variant="primary" onClick={() => handleStartBooking(srv.id)}>
                        Book
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Info Column */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 text-xs">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Business & Contact Info
              </h3>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Working Hours</span>
                    <span className="text-slate-500">{provider.workingHours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Response Time</span>
                    <span className="text-slate-500">{provider.responseTime} ({provider.responseRate}% response rate)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Covered Areas in Adama</span>
                    <span className="text-slate-500">{provider.serviceAreas.join(', ')}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Languages Spoken</span>
                    <span className="text-slate-500">{provider.languages.join(', ')}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Contact Phone</span>
                    <span className="text-slate-500">{provider.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: SERVICES (Section 23) */}
      {activeTab === 'services' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Available Service Offerings
              </h2>
              <p className="text-xs text-slate-500">
                All prices shown below are estimates. Exact charges are finalized after provider inspects the work on-site.
              </p>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full self-start sm:self-auto">
              Direct Provider Payment
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {provider.services.map(srv => {
              const minEst = srv.minPrice || srv.startingPrice;
              const maxEst = srv.maxPrice || srv.startingPrice * 2.2;

              return (
                <div
                  key={srv.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">{srv.name}</h3>
                        {srv.serviceTypeName && (
                          <span className="text-[11px] text-slate-500 font-medium">Type: {srv.serviceTypeName}</span>
                        )}
                      </div>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 capitalize">
                        {srv.pricingUnit ? srv.pricingUnit.replace('_', ' ') : srv.pricingType}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {srv.description}
                    </p>

                    <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500">Estimated Price:</span>
                        <span className="font-extrabold text-slate-900 dark:text-white tabular-nums">
                          {formatCurrency(minEst)} – {formatCurrency(maxEst)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[11px] text-slate-400">
                        <span>{srv.isNegotiable !== false ? '✓ Negotiable' : 'Fixed estimate'}</span>
                        <span>Paid directly upon completion</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400">
                      Estimated duration: <strong className="text-slate-700 dark:text-slate-200">{srv.estimatedDuration}</strong>
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Starting from</span>
                      <span className="text-base font-black text-slate-900 dark:text-white tabular-nums">
                        {formatCurrency(srv.startingPrice)}
                      </span>
                    </div>
                    <Button variant="primary" size="sm" onClick={() => handleStartBooking(srv.id)}>
                      Request Service
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: PORTFOLIO (Section 24) */}
      {activeTab === 'portfolio' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Project Showcase & Past Work
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {provider.portfolio.map(item => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs space-y-3"
              >
                <div className="aspect-4/3 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="capitalize">{item.category}</span>
                    <span>{item.dateCompleted}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: REVIEWS (Section 25) */}
      {activeTab === 'reviews' && (
        <div className="space-y-8">
          {/* Reviews summary & rating distribution */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 text-center md:text-left space-y-2">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                {provider.rating.toFixed(1)}
              </span>
              <div>
                <RatingStars rating={provider.rating} size="lg" />
              </div>
              <p className="text-xs text-slate-500">
                Based on <strong className="tabular-nums">{providerReviews.length}</strong> verified customer reviews in Adama
              </p>
            </div>

            {/* Distribution bars */}
            <div className="md:col-span-8 space-y-2 text-xs">
              {[5, 4, 3, 2, 1].map(stars => {
                const count = ratingCounts[stars as keyof typeof ratingCounts] || 0;
                const percentage = Math.round((count / totalReviews) * 100);
                return (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="w-12 text-slate-600 dark:text-slate-400 tabular-nums">{stars} stars</span>
                    <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-slate-400 tabular-nums">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Review List */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Customer Reviews ({providerReviews.length})
            </h3>
            <div className="space-y-4">
              {providerReviews.map(rev => (
                <div
                  key={rev.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={rev.customerAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'}
                        alt={rev.customerName}
                        className="w-10 h-10 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">{rev.customerName}</h4>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                          <span>{new Date(rev.createdAt).toLocaleDateString()}</span>
                          <span>·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{rev.serviceName}</span>
                        </div>
                      </div>
                    </div>

                    <RatingStars rating={rev.rating} size="sm" />
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {rev.comment}
                  </p>

                  {/* Provider reply if exists */}
                  {rev.response && (
                    <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-l-2 border-emerald-600 text-xs space-y-1">
                      <div className="flex items-center justify-between text-slate-500 font-semibold text-[11px]">
                        <span>Response from {provider.businessName}:</span>
                        <span>{new Date(rev.response.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">{rev.response.comment}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: ABOUT */}
      {activeTab === 'about' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 max-w-3xl">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              About {provider.businessName}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {provider.about}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block">Registration Type</span>
              <strong className="text-slate-800 dark:text-slate-200 capitalize">
                {provider.businessType.replace('_', ' ')}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Member Since</span>
              <strong className="text-slate-800 dark:text-slate-200">
                {provider.joinedDate}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Primary Workshop Location</span>
              <strong className="text-slate-800 dark:text-slate-200">
                {provider.address}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Service Verification Status</span>
              <strong className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Identity & License Verified
              </strong>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      <BookingRequestModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        provider={provider}
        preselectedServiceId={preselectedServiceId}
      />
    </div>
  );
};
