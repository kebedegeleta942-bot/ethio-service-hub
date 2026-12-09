import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProviderCard } from '../../components/provider/ProviderCard';
import { BookingRequestModal } from '../../components/booking/BookingRequestModal';
import { Reveal } from '../../components/common/Reveal';
import { CountUp } from '../../components/common/CountUp';
import { Provider } from '../../types';
import {
  Search,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Star,
  Quote,
  BadgeCheck,
  Timer,
  MessageSquareText,
  CalendarCheck,
  ThumbsUp,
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
  Palette,
  type LucideIcon
} from 'lucide-react';
import { mockCities } from '../../data/mockCities';
import heroImage from '../../assets/images/hero_ethio_services_1790408452416.jpg';
import cityImage from '../../assets/images/adama_city_campus.jpg';
import providerCtaImage from '../../assets/images/provider_hub_building.jpg';
import trustImage from '../../assets/images/service_electronics_1790408462371.jpg';

// Icon + tint per category (class names are written out in full so Tailwind can see them)
const CATEGORY_STYLES: Record<string, { Icon: LucideIcon; tint: string }> = {
  Zap: { Icon: Zap, tint: 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400' },
  Wrench: { Icon: Wrench, tint: 'bg-blue-100 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400' },
  Car: { Icon: Car, tint: 'bg-red-100 text-red-600 dark:bg-red-950/60 dark:text-red-400' },
  Laptop: { Icon: Laptop, tint: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400' },
  Smartphone: { Icon: Smartphone, tint: 'bg-violet-100 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400' },
  Sparkles: { Icon: Sparkles, tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400' },
  Cpu: { Icon: Cpu, tint: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-400' },
  Hammer: { Icon: Hammer, tint: 'bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-400' },
  Paintbrush: { Icon: Paintbrush, tint: 'bg-pink-100 text-pink-600 dark:bg-pink-950/60 dark:text-pink-400' },
  HardHat: { Icon: HardHat, tint: 'bg-orange-100 text-orange-600 dark:bg-orange-950/60 dark:text-orange-400' },
  BookOpen: { Icon: BookOpen, tint: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' },
  Camera: { Icon: Camera, tint: 'bg-teal-100 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400' },
  PartyPopper: { Icon: PartyPopper, tint: 'bg-purple-100 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400' },
  Truck: { Icon: Truck, tint: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-400' },
  Scissors: { Icon: Scissors, tint: 'bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400' },
  Layers: { Icon: Layers, tint: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/60 dark:text-yellow-400' },
  Printer: { Icon: Printer, tint: 'bg-sky-100 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400' },
  Palette: { Icon: Palette, tint: 'bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-950/60 dark:text-fuchsia-400' }
};
const DEFAULT_CATEGORY_STYLE = {
  Icon: Wrench,
  tint: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400'
};

const SectionHeading: React.FC<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  action?: React.ReactNode;
}> = ({ eyebrow, title, subtitle, center, action }) => (
  <div
    className={`flex flex-col gap-4 mb-10 ${
      center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
    }`}
  >
    <div className={center ? 'max-w-2xl' : 'max-w-2xl'}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400 mb-3">
          <span className="w-6 h-0.5 bg-gold-500 rounded-full" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">{subtitle}</p>
      )}
    </div>
    {action}
  </div>
);

export const HomePage: React.FC = () => {
  const { categories, providers, reviews } = useData();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Adama');
  const [bookingProvider, setBookingProvider] = useState<Provider | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCity) params.set('city', selectedCity);
    navigate(`/providers?${params.toString()}`);
  };

  // Headline numbers derived from the data instead of hard-coded
  const stats = useMemo(() => {
    const totalProviders = categories.reduce((sum, c) => sum + (c.providerCount || 0), 0);
    const totalJobs = providers.reduce((sum, p) => sum + (p.completedJobs || 0), 0);
    const avgRating = providers.length
      ? providers.reduce((sum, p) => sum + p.rating, 0) / providers.length
      : 0;
    return { totalProviders, totalJobs, avgRating, cities: mockCities.length };
  }, [categories, providers]);

  const featuredProviders = providers.slice(0, 4);

  const testimonials = useMemo(
    () => reviews.filter(r => r.status === 'published' && r.rating >= 4 && r.comment.length > 40).slice(0, 3),
    [reviews]
  );

  const steps = [
    { icon: Search, key: 'step1', title: 'Search', desc: 'Find the exact skilled trade or home service you need in your neighborhood.' },
    { icon: ShieldCheck, key: 'step2', title: 'Compare', desc: 'Explore verified profiles, customer reviews, prices, and past project photos.' },
    { icon: CalendarCheck, key: 'step3', title: 'Book', desc: 'Send a direct request with your preferred time, location, and job description.' },
    { icon: ThumbsUp, key: 'step4', title: 'Get It Done', desc: 'Work is completed on site. Settle payment directly in ETB and rate your experience.' }
  ];

  const trustPoints = [
    { icon: BadgeCheck, key: 'verified', title: 'Verified Providers', desc: 'Discover professionals with verified national IDs, trade licenses, and TVET credentials.' },
    { icon: Star, key: 'reviews', title: 'Real Reviews', desc: 'Authentic feedback and ratings from customers who actually completed services.' },
    { icon: MapPin, key: 'local', title: 'Local to Your City', desc: 'Find pros stationed right in your sub-city for fast dispatch and quick response times.' },
    { icon: MessageSquareText, key: 'simple', title: 'Simple Booking', desc: 'No convoluted processes. Clear communication directly with the specialist.' }
  ];

  const floatClass = reduceMotion ? '' : 'animate-float';
  const floatSlowClass = reduceMotion ? '' : 'animate-float-slow';

  return (
    <div>
      {/* 1. HERO */}
      <section className="relative hero-surface text-white overflow-hidden">
        {/* Background photo, tinted green so the text stays readable */}
        <img
          src={providerCtaImage}
          alt=""
          aria-hidden="true"
          decoding="async"
          width={1038}
          height={700}
          className="absolute inset-0 w-full h-full object-cover object-center brightness-110 saturate-110 contrast-105"
        />
        {/* Dark only behind the text (left); the photo stays bright on the right */}
        <div
          className="absolute inset-0 bg-linear-to-b from-emerald-950/80 via-emerald-950/55 to-emerald-950/35 lg:bg-linear-to-r lg:from-emerald-950/92 lg:via-emerald-950/60 lg:via-45% lg:to-transparent"
          aria-hidden="true"
        />
        {/* Soft light to lift the photo */}
        <div
          className="absolute inset-0 bg-[radial-gradient(60rem_28rem_at_85%_35%,rgb(255_255_255/0.22),transparent_65%)]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 pattern-tilet opacity-20" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 lg:pt-20 lg:pb-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7 text-left">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 glass rounded-full pl-2 pr-4 py-1.5 text-xs font-semibold text-emerald-50"
              >
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-gold-400 text-emerald-950">
                  <MapPin className="w-3 h-3" />
                </span>
                Now serving Adama, Oromia &amp; key Ethiopian hubs
              </motion.div>

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-balance"
              >
                {t('hero.title', 'Find Trusted Services Near You')}
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="text-base sm:text-lg text-emerald-50/85 max-w-xl leading-relaxed"
              >
                {t(
                  'hero.subtitle',
                  'Connect with reliable local professionals and businesses for the services you need in Adama and beyond.'
                )}
              </motion.p>

              {/* Search */}
              <motion.form
                onSubmit={handleSearchSubmit}
                role="search"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="bg-white dark:bg-slate-900 p-2 sm:p-2.5 rounded-2xl shadow-2xl shadow-black/30 flex flex-col sm:flex-row gap-2 text-slate-900 dark:text-white"
              >
                <label className="flex-1 flex items-center gap-2.5 px-3 py-2 rounded-xl focus-within:bg-slate-50 dark:focus-within:bg-slate-800 transition-colors">
                  <Search className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span className="sr-only">Service</span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder={t('hero.searchPlaceholder', 'What service do you need? (e.g. Electrician, Plumbing)')}
                    className="w-full text-sm bg-transparent focus:outline-none placeholder:text-slate-400"
                  />
                </label>

                <label className="sm:w-48 flex items-center gap-2 px-3 py-2 rounded-xl sm:border-l border-slate-200 dark:border-slate-800">
                  <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span className="sr-only">City</span>
                  <select
                    value={selectedCity}
                    onChange={e => setSelectedCity(e.target.value)}
                    className="w-full text-sm bg-transparent focus:outline-none cursor-pointer font-semibold"
                  >
                    {mockCities.map(city => (
                      <option key={city.id} value={city.name} className="bg-white dark:bg-slate-900">
                        {city.name}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 h-12 bg-linear-to-r from-emerald-700 to-emerald-600 hover:from-emerald-800 hover:to-emerald-700 text-white text-sm font-bold rounded-xl shadow-md transition-all shrink-0 cursor-pointer flex items-center justify-center gap-2 group"
                >
                  <span>{t('hero.searchBtn', 'Find Services')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.form>

              {/* Popular searches */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-emerald-100/80 mr-1">{t('hero.popular', 'Popular:')}</span>
                {['Electrical', 'Plumbing', 'Cleaning', 'Phone Repair'].map(term => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => navigate(`/providers?q=${encodeURIComponent(term)}&city=${encodeURIComponent(selectedCity)}`)}
                    className="glass rounded-full px-3.5 py-1.5 font-semibold text-white hover:bg-white/25 transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-gold-400/40 via-transparent to-emerald-400/30 blur-xl" aria-hidden="true" />
                <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl aspect-4/5 sm:aspect-16/11 lg:aspect-4/5">
                  <img
                    src={heroImage}
                    alt="Verified Ethiopian technicians at work in Adama"
                    className="w-full h-full object-cover"
                    width={1376}
                    height={768}
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-transparent to-transparent" />
                </div>

                {/* Floating info cards */}
                <div className={`absolute -left-4 sm:-left-8 top-10 ${floatClass}`}>
                  <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                    </span>
                    <div className="text-left">
                      <p className="text-sm font-bold leading-tight">ID &amp; license checked</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Every verified pro</p>
                    </div>
                  </div>
                </div>

                <div className={`absolute -right-3 sm:-right-6 bottom-12 ${floatSlowClass}`}>
                  <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
                      <Timer className="w-5 h-5" />
                    </span>
                    <div className="text-left">
                      <p className="text-sm font-bold leading-tight">Fast response</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Often within minutes</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS: overlaps the hero */}
      <section className="relative -mt-16 lg:-mt-20 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 lg:grid-cols-4 bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-emerald-950/10 border border-slate-200 dark:border-slate-800 divide-x divide-y lg:divide-y-0 divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {[
              { label: 'Local professionals', value: stats.totalProviders, suffix: '+', decimals: 0 },
              { label: 'Jobs completed', value: stats.totalJobs, suffix: '+', decimals: 0 },
              { label: 'Average rating', value: stats.avgRating, suffix: ' / 5', decimals: 1 },
              { label: 'Cities served', value: stats.cities, suffix: '', decimals: 0 }
            ].map(item => (
              <div key={item.label} className="p-5 sm:p-7 text-left">
                <dd className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-800 dark:text-emerald-400 tabular-nums">
                  <CountUp value={item.value} suffix={item.suffix} decimals={item.decimals} />
                </dd>
                <dt className="mt-1 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">{item.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* 3. CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 text-left">
        <Reveal>
          <SectionHeading
            eyebrow="Browse"
            title={t('categories.title', 'What service do you need?')}
            subtitle={t(
              'categories.subtitle',
              'Explore skilled trades, technical specialists, and everyday local home services.'
            )}
            action={
              <Link
                to="/services"
                className="text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 flex items-center gap-1.5 shrink-0 group"
              >
                <span>{t('categories.viewAll', `View All ${categories.length} Categories`)}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            }
          />
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.slice(0, 12).map((cat, i) => {
            const { Icon, tint } = CATEGORY_STYLES[cat.icon] ?? DEFAULT_CATEGORY_STYLE;
            return (
              <Reveal key={cat.id} delay={Math.min(i * 0.04, 0.3)} y={16}>
                <Link
                  to={`/services/${cat.slug}`}
                  className="group card-lift h-full p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 flex flex-col justify-between"
                >
                  <div className="space-y-3.5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform ${tint}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-snug">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400 font-semibold tabular-nums">
                      {cat.providerCount} pros
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="mt-20 lg:mt-28 bg-slate-100/70 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 py-20 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Simple process"
              title={t('how.title', 'How ServiceHub Works')}
              subtitle={t('how.subtitle', 'Simple, transparent, and direct service connections in four clear steps.')}
            />
          </Reveal>

          <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div
              className="hidden lg:block absolute top-9 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-emerald-300 dark:border-emerald-800"
              aria-hidden="true"
            />
            {steps.map((step, i) => (
              <Reveal key={step.key} delay={i * 0.08}>
                <li className="relative h-full bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 list-none">
                  <div className="relative flex items-center justify-center w-[72px] h-[72px] -mt-12 mb-2 rounded-2xl bg-linear-to-br from-emerald-600 to-emerald-800 text-white shadow-lg shadow-emerald-900/25">
                    <step.icon className="w-7 h-7" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gold-400 text-emerald-950 text-xs font-extrabold flex items-center justify-center ring-4 ring-slate-100 dark:ring-slate-950">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {t(`how.${step.key}.title`, step.title)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(`how.${step.key}.desc`, step.desc)}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. FEATURED PROVIDERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-left">
        <Reveal>
          <SectionHeading
            eyebrow="Top rated"
            title="Featured Verified Providers in Adama"
            subtitle="Top-rated electricians, mechanics, plumbers, and home care specialists with verified credentials."
            action={
              <Link
                to="/providers"
                className="text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 flex items-center gap-1.5 shrink-0 group"
              >
                <span>Explore All Providers</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProviders.map((provider, i) => (
            <Reveal key={provider.id} delay={i * 0.07} className="h-full">
              <ProviderCard provider={provider} onRequestBooking={p => setBookingProvider(p)} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5b. CITY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28 text-left">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl shadow-xl min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-end">
            <img
              src={cityImage}
              alt="Aerial view of a modern campus surrounded by greenery, with the city and mountains beyond"
              loading="lazy"
              decoding="async"
              width={1920}
              height={1089}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/40 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 top-0 tricolor-bar" aria-hidden="true" />

            <div className="relative w-full p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:items-end text-white">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                  <span className="w-6 h-0.5 bg-gold-400 rounded-full" aria-hidden="true" />
                  Rooted in Adama
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-balance leading-tight">
                  A city that builds, repairs and grows together
                </h2>
                <p className="text-base text-slate-200 max-w-xl leading-relaxed">
                  From campus neighborhoods to busy commercial streets, ServiceHub connects Adama with the skilled
                  people who keep it running, and is expanding to more Ethiopian cities.
                </p>
              </div>

              <div className="lg:col-span-5 lg:justify-self-end">
                <p className="text-xs font-semibold text-slate-300 mb-2.5">Find professionals in</p>
                <div className="flex flex-wrap gap-2">
                  {mockCities.slice(0, 6).map(city => (
                    <Link
                      key={city.id}
                      to={`/providers?city=${encodeURIComponent(city.name)}`}
                      className="glass rounded-full px-4 py-2 text-sm font-semibold text-white hover:bg-white/25 transition-colors"
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white">
            <div className="absolute inset-0 pattern-tilet opacity-40" aria-hidden="true" />
            <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl" aria-hidden="true" />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 p-8 sm:p-12 lg:p-14 items-center">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400 mb-3">
                  <span className="w-6 h-0.5 bg-gold-400 rounded-full" aria-hidden="true" />
                  Why ServiceHub
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
                  {t('trust.title', 'Why Choose ServiceHub?')}
                </h2>
                <p className="text-base text-slate-400 mt-3 max-w-lg leading-relaxed">
                  Empowering Ethiopian craftsmanship with transparent discovery and fair pricing.
                </p>

                <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {trustPoints.map(point => (
                    <li key={point.key} className="space-y-2">
                      <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400">
                        <point.icon className="w-5 h-5" />
                      </span>
                      <h3 className="text-base font-bold text-white">
                        {t(`trust.${point.key}.title`, point.title)}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {t(`trust.${point.key}.desc`, point.desc)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative hidden lg:block">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-5/4">
                  <img
                    src={trustImage}
                    alt="Technician repairing electronics"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={896}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 to-transparent" />
                </div>
                <div className="absolute -bottom-5 -left-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  <div className="text-left">
                    <p className="text-sm font-bold">Pay in ETB, on site</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">No hidden platform fees for customers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. TESTIMONIALS (only if there are published reviews) */}
      {testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 text-left">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Customer stories"
              title="Loved by customers across Adama"
              subtitle="Real reviews from verified bookings."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((review, i) => (
              <Reveal key={review.id} delay={i * 0.08} className="h-full">
                <figure className="h-full card-lift bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col">
                  <Quote className="w-8 h-8 text-gold-500/70" aria-hidden="true" />
                  <div className="flex gap-0.5 mt-3" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${s < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'}`}
                      />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-5 flex-1">
                    {review.comment}
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    {review.customerAvatar ? (
                      <img
                        src={review.customerAvatar}
                        alt=""
                        loading="lazy"
                        className="w-10 h-10 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
                        {review.customerName.charAt(0)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{review.customerName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{review.serviceName}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* 8. PROVIDER CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-left">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl hero-surface text-white shadow-xl">
            <div className="absolute inset-0 pattern-tilet opacity-50" aria-hidden="true" />
            <div className="relative grid grid-cols-1 lg:grid-cols-2 items-stretch">
              <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
                <div className="space-y-3 max-w-xl">
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-[0.18em]">
                    For skilled technicians &amp; businesses
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
                    Grow your business with ServiceHub in Adama
                  </h3>
                  <p className="text-base text-emerald-50/85 leading-relaxed">
                    Get discovered by local clients across Adama, receive high-intent job requests, showcase your
                    past work, and build your digital reputation.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    to="/become-provider"
                    className="px-7 h-12 inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-emerald-950 font-bold text-sm rounded-xl shadow-lg transition-colors whitespace-nowrap group"
                  >
                    Join as a Provider
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="px-6 h-12 inline-flex items-center justify-center border border-white/30 text-white font-bold text-sm rounded-xl hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Image panel, fading into the green on the text side */}
              <div className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-[420px]">
                <img
                  src={providerCtaImage}
                  alt="Modern green facility surrounded by trees and a quiet road"
                  loading="lazy"
                  decoding="async"
                  width={1038}
                  height={700}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-linear-to-b lg:bg-linear-to-r from-emerald-950 via-emerald-950/20 to-transparent lg:via-emerald-950/10"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </Reveal>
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
