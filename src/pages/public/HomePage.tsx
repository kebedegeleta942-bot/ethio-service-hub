import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProviderCard } from '../../components/provider/ProviderCard';
import { BookingRequestModal } from '../../components/booking/BookingRequestModal';
import { Provider } from '../../types';
import {
  Search,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Users,
  CheckCircle2,
  Star,
  Zap,
  Wrench,
  Car,
  Laptop,
  Smartphone,
  Sparkles,
  Cpu,
  Hammer,
  Paintbrush,
  HardHat,
  BookOpen,
  Camera,
  PartyPopper,
  Truck,
  Scissors,
  Layers,
  Printer,
  Palette
} from 'lucide-react';
import { mockCities } from '../../data/mockCities';

export const HomePage: React.FC = () => {
  const { categories, providers } = useData();
  const { t, formatCurrency } = useLanguage();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Adama');
  const [bookingProvider, setBookingProvider] = useState<Provider | null>(null);

  // Icon mapping for categories
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-5 h-5 text-amber-500" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-blue-500" />;
      case 'Car': return <Car className="w-5 h-5 text-red-500" />;
      case 'Laptop': return <Laptop className="w-5 h-5 text-indigo-500" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-violet-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-emerald-500" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-cyan-500" />;
      case 'Hammer': return <Hammer className="w-5 h-5 text-amber-700" />;
      case 'Paintbrush': return <Paintbrush className="w-5 h-5 text-pink-500" />;
      case 'HardHat': return <HardHat className="w-5 h-5 text-orange-500" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-emerald-600" />;
      case 'Camera': return <Camera className="w-5 h-5 text-teal-500" />;
      case 'PartyPopper': return <PartyPopper className="w-5 h-5 text-purple-500" />;
      case 'Truck': return <Truck className="w-5 h-5 text-blue-600" />;
      case 'Scissors': return <Scissors className="w-5 h-5 text-rose-500" />;
      case 'Layers': return <Layers className="w-5 h-5 text-yellow-600" />;
      case 'Printer': return <Printer className="w-5 h-5 text-sky-500" />;
      case 'Palette': return <Palette className="w-5 h-5 text-fuchsia-500" />;
      default: return <Wrench className="w-5 h-5 text-emerald-600" />;
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCity) params.set('city', selectedCity);
    navigate(`/providers?${params.toString()}`);
  };

  // Top featured providers in Adama
  const featuredProviders = providers.slice(0, 4);

  return (
    <div className="space-y-16 lg:space-y-24">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-12 lg:pt-16 lg:pb-20 border-b border-slate-200 dark:border-slate-800 bg-linear-to-b from-emerald-900/5 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Regional launch tag (clean text, no garish badge sandwich) */}
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Now Serving Adama, Oromia & Key Ethiopian Hubs</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight text-balance">
                {t('hero.title', 'Find Trusted Services Near You')}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                {t('hero.subtitle', 'Connect with reliable local professionals and businesses for the services you need in Adama and beyond.')}
              </p>

              {/* Large Search Box */}
              <form
                onSubmit={handleSearchSubmit}
                className="bg-white dark:bg-slate-900 p-2.5 sm:p-3 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-2.5"
              >
                <div className="flex-1 flex items-center gap-2 px-3 py-1.5 border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-800">
                  <Search className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder={t('hero.searchPlaceholder', 'What service do you need? (e.g. Electrician, Plumbing)')}
                    className="w-full text-xs sm:text-sm bg-transparent focus:outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
                  />
                </div>

                <div className="sm:w-48 flex items-center gap-2 px-3 py-1.5">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <select
                    value={selectedCity}
                    onChange={e => setSelectedCity(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-transparent focus:outline-none text-slate-900 dark:text-white cursor-pointer font-medium"
                  >
                    {mockCities.map(city => (
                      <option key={city.id} value={city.name} className="bg-white dark:bg-slate-900">
                        {city.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-colors shrink-0 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>{t('hero.searchBtn', 'Find Services')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Quick links & Claim to Proof Adjacency */}
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{t('hero.popular', 'Popular:')}</span>
                {['Electrical', 'Plumbing', 'Cleaning', 'Phone Repair'].map(term => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchQuery(term);
                      navigate(`/providers?q=${term}&city=${selectedCity}`);
                    }}
                    className="hover:text-emerald-700 dark:hover:text-emerald-400 hover:underline cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-16/10">
                <img
                  src="/src/assets/images/hero_ethio_services_1790408452416.jpg"
                  alt="Verified Ethiopian technicians in Adama"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 text-left text-white">
                  <p className="text-xs font-semibold text-emerald-400">Local Excellence</p>
                  <p className="text-sm sm:text-base font-bold">190+ Verified Technicians in Adama</p>
                  <p className="text-[11px] text-slate-300 mt-0.5">Electrical · Plumbing · Electronics · Mechanics</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('categories.title', 'What service do you need?')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {t('categories.subtitle', 'Explore skilled trades, technical specialists, and everyday local home services.')}
            </p>
          </div>
          <Link
            to="/services"
            className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 flex items-center gap-1 shrink-0"
          >
            <span>{t('categories.viewAll', 'View All 18 Categories')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {categories.slice(0, 12).map(cat => (
            <Link
              key={cat.id}
              to={`/services/${cat.slug}`}
              className="group p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getCategoryIcon(cat.icon)}
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2 leading-snug">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 font-semibold tabular-nums">
                {cat.providerCount} providers in Adama
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS (Section 13) */}
      <section className="bg-slate-100/70 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 py-16 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('how.title', 'How ServiceHub Works')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              {t('how.subtitle', 'Simple, transparent, and direct service connections in four clear steps.')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">01</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('how.step1.title', 'Search')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('how.step1.desc', 'Find the exact skilled trade or home service you need in your neighborhood.')}
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">02</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('how.step2.title', 'Compare')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('how.step2.desc', 'Explore verified profiles, customer reviews, prices, and past project photos.')}
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">03</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('how.step3.title', 'Book')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('how.step3.desc', 'Send a direct request with your preferred time, location, and job description.')}
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">04</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('how.step4.title', 'Get It Done')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('how.step4.desc', 'Work is completed on site. Settle payment directly in ETB and rate your experience.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROVIDERS IN ADAMA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Verified Providers in Adama
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Top-rated electricians, mechanics, plumbers, and home care specialists with verified credentials.
            </p>
          </div>
          <Link
            to="/providers"
            className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 flex items-center gap-1 shrink-0"
          >
            <span>Explore All Providers</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProviders.map(provider => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              onRequestBooking={p => setBookingProvider(p)}
            />
          ))}
        </div>
      </section>

      {/* 5. TRUST SECTION (Section 14) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 lg:p-14">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('trust.title', 'Why Choose ServiceHub?')}
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Empowering Ethiopian craftsmanship with transparent discovery and fair pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2.5">
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
              <h3 className="text-base font-bold text-white">
                {t('trust.verified.title', 'Verified Providers')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('trust.verified.desc', 'Discover professionals with verified national IDs, trade licenses, and TVET credentials.')}
              </p>
            </div>

            <div className="space-y-2.5">
              <Star className="w-8 h-8 text-amber-400" />
              <h3 className="text-base font-bold text-white">
                {t('trust.reviews.title', 'Real Reviews')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('trust.reviews.desc', 'Authentic feedback and ratings from customers who actually completed services.')}
              </p>
            </div>

            <div className="space-y-2.5">
              <MapPin className="w-8 h-8 text-emerald-400" />
              <h3 className="text-base font-bold text-white">
                {t('trust.local.title', 'Local to Your City')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('trust.local.desc', 'Find pros stationed right in your sub-city for fast dispatch and quick response times.')}
              </p>
            </div>

            <div className="space-y-2.5">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              <h3 className="text-base font-bold text-white">
                {t('trust.simple.title', 'Simple Booking')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('trust.simple.desc', 'No convoluted processes. Clear communication directly with the specialist.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION FOR PROVIDERS (Section 36) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-left">
        <div className="border border-slate-200 dark:border-slate-800 bg-linear-to-r from-emerald-50 dark:from-emerald-950/20 to-white dark:to-slate-900 rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              For Skilled Technicians & Businesses
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Grow Your Business With ServiceHub in Adama
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Get discovered by local clients across Adama, receive high-intent job requests, showcase your past work, and build your digital reputation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              to="/become-provider"
              className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm rounded-xl shadow-md transition-colors whitespace-nowrap"
            >
              Join as a Provider
            </Link>
            <Link
              to="/how-it-works"
              className="px-5 py-3 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingRequestModal
        isOpen={!!bookingProvider}
        onClose={() => setBookingProvider(null)}
        provider={bookingProvider}
      />
    </div>
  );
};
