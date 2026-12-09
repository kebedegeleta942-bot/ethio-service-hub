import React, { useState, useMemo } from 'react';
import { PageHero } from '../../components/common/PageHero';
import { useSearchParams } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProviderCard } from '../../components/provider/ProviderCard';
import { BookingRequestModal } from '../../components/booking/BookingRequestModal';
import { Drawer } from '../../components/common/Drawer';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { Provider, SearchFilters } from '../../types';
import { filterAndSortProviders } from '../../services/providerService';
import { mockCities } from '../../data/mockCities';
import { Search, SlidersHorizontal, RotateCcw, ShieldCheck, MapPin } from 'lucide-react';

export const ProvidersPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { providers, categories } = useData();
  const { formatCurrency } = useLanguage();

  const [bookingProvider, setBookingProvider] = useState<Provider | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Read filter params from URL or defaults
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || 'all';
  const cityParam = searchParams.get('city') || 'Adama';
  const sortByParam = (searchParams.get('sort') as SearchFilters['sortBy']) || 'recommended';
  const verifiedOnlyParam = searchParams.get('verified') === 'true';
  const minRatingParam = Number(searchParams.get('minRating')) || 0;
  const maxPriceParam = Number(searchParams.get('maxPrice')) || 10000;

  // Local filter states
  const [query, setQuery] = useState(queryParam);
  const [category, setCategory] = useState(categoryParam);
  const [city, setCity] = useState(cityParam);
  const [sortBy, setSortBy] = useState<SearchFilters['sortBy']>(sortByParam);
  const [verifiedOnly, setVerifiedOnly] = useState(verifiedOnlyParam);
  const [minRating, setMinRating] = useState(minRatingParam);
  const [maxPrice, setMaxPrice] = useState(maxPriceParam);

  // Sync to URL
  const updateURL = (newFilters: {
    q?: string;
    category?: string;
    city?: string;
    sort?: string;
    verified?: boolean;
    minRating?: number;
    maxPrice?: number;
  }) => {
    const params = new URLSearchParams(searchParams);
    if (newFilters.q !== undefined) {
      if (newFilters.q) params.set('q', newFilters.q);
      else params.delete('q');
    }
    if (newFilters.category !== undefined) {
      if (newFilters.category !== 'all') params.set('category', newFilters.category);
      else params.delete('category');
    }
    if (newFilters.city !== undefined) {
      if (newFilters.city) params.set('city', newFilters.city);
      else params.delete('city');
    }
    if (newFilters.sort !== undefined) {
      params.set('sort', newFilters.sort);
    }
    if (newFilters.verified !== undefined) {
      if (newFilters.verified) params.set('verified', 'true');
      else params.delete('verified');
    }
    if (newFilters.minRating !== undefined) {
      if (newFilters.minRating > 0) params.set('minRating', newFilters.minRating.toString());
      else params.delete('minRating');
    }
    if (newFilters.maxPrice !== undefined) {
      if (newFilters.maxPrice < 10000) params.set('maxPrice', newFilters.maxPrice.toString());
      else params.delete('maxPrice');
    }
    setSearchParams(params, { replace: true });
  };

  const handleClearFilters = () => {
    setQuery('');
    setCategory('all');
    setCity('Adama');
    setSortBy('recommended');
    setVerifiedOnly(false);
    setMinRating(0);
    setMaxPrice(10000);
    setSearchParams(new URLSearchParams());
  };

  // Filtered and sorted providers
  const filteredProviders = useMemo(() => {
    const filters: SearchFilters = {
      query,
      category,
      city,
      sortBy,
      verifiedOnly,
      minRating: minRating > 0 ? minRating : undefined,
      maxPrice: maxPrice < 10000 ? maxPrice : undefined
    };
    return filterAndSortProviders(providers, filters);
  }, [providers, query, category, city, sortBy, verifiedOnly, minRating, maxPrice]);

  // Sidebar Filter Controls Component
  const FilterControls = () => (
    <div className="space-y-6 text-left">
      {/* Category selector */}
      <div>
        <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">
          Service Category
        </label>
        <select
          value={category}
          onChange={e => {
            setCategory(e.target.value);
            updateURL({ category: e.target.value });
          }}
          className="w-full text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2 focus:ring-2 focus:ring-emerald-500"
        >
          <option value="all">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Location / City */}
      <div>
        <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">
          City
        </label>
        <select
          value={city}
          onChange={e => {
            setCity(e.target.value);
            updateURL({ city: e.target.value });
          }}
          className="w-full text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2 focus:ring-2 focus:ring-emerald-500"
        >
          {mockCities.map(c => (
            <option key={c.id} value={c.name}>
              {c.name} {c.name === 'Adama' ? '(Initial Hub)' : ''}
            </option>
          ))}
        </select>
      </div>

      {/* Verified Filter */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={e => {
              setVerifiedOnly(e.target.checked);
              updateURL({ verified: e.target.checked });
            }}
            className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
          />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Verified Providers Only
          </span>
        </label>
      </div>

      {/* Minimum Rating */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className="block text-xs font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">
          Minimum Rating
        </label>
        <div className="space-y-1.5 text-xs">
          {[
            { val: 0, label: 'Any Rating' },
            { val: 4.8, label: '4.8 ★ & above' },
            { val: 4.5, label: '4.5 ★ & above' },
            { val: 4.0, label: '4.0 ★ & above' }
          ].map(r => (
            <label key={r.val} className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
              <input
                type="radio"
                name="minRating"
                checked={minRating === r.val}
                onChange={() => {
                  setMinRating(r.val);
                  updateURL({ minRating: r.val });
                }}
                className="text-emerald-600 focus:ring-emerald-500"
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Max Starting Price */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Max Starting Price
          </label>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
            {maxPrice >= 10000 ? 'Any Price' : formatCurrency(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min="300"
          max="10000"
          step="250"
          value={maxPrice}
          onChange={e => {
            const val = Number(e.target.value);
            setMaxPrice(val);
            updateURL({ maxPrice: val });
          }}
          className="w-full accent-emerald-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>ETB 300</span>
          <span>ETB 10,000+</span>
        </div>
      </div>

      {/* Reset button */}
      <button
        type="button"
        onClick={handleClearFilters}
        className="w-full py-2 px-3 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Reset Filters</span>
      </button>
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow="Providers"
        title="Find Verified Professionals Near You"
        subtitle="Compare ratings, prices and experience, then send a service request directly."
      />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 text-left">
      {/* Top Search & Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex-1 w-full flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                updateURL({ q: e.target.value });
              }}
              placeholder="Search by pro name, service, or specialty (e.g. Abebe, Inverter, Wiring)..."
              className="w-full text-xs sm:text-sm bg-transparent focus:outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>

          {/* Sort Selector */}
          <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2">
            <span className="text-xs text-slate-400 whitespace-nowrap">Sort by:</span>
            <select
              value={sortBy}
              onChange={e => {
                const val = e.target.value as SearchFilters['sortBy'];
                setSortBy(val);
                updateURL({ sort: val });
              }}
              className="text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-3 py-2 focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="newest">Most Completed Jobs</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
            </select>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open search filters"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Filters + Right Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Left Filter Panel */}
        <aside className="hidden lg:block lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs sticky top-20">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
              <span>Filters</span>
            </h3>
            {(category !== 'all' || verifiedOnly || minRating > 0 || maxPrice < 10000 || query) && (
              <button
                onClick={handleClearFilters}
                className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>
          {FilterControls()}
        </aside>

        {/* Right Results Grid */}
        <div className="lg:col-span-9 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing <strong className="text-slate-900 dark:text-white tabular-nums">{filteredProviders.length}</strong> available providers in {city}
            </span>
          </div>

          {filteredProviders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredProviders.map(provider => (
                <ProviderCard
                  key={provider.id}
                  provider={provider}
                  onRequestBooking={p => setBookingProvider(p)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No providers match your criteria"
              description="Try adjusting your search terms, removing rating filters, or broadening your city selection."
              actionText="Reset All Filters"
              onAction={handleClearFilters}
              iconType="search"
            />
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <Drawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        title="Filter Service Providers"
      >
        {FilterControls()}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          <Button
            variant="primary"
            className="w-full"
            onClick={() => setMobileFilterOpen(false)}
          >
            Apply Filters ({filteredProviders.length} results)
          </Button>
        </div>
      </Drawer>

      {/* Booking Request Modal */}
      <BookingRequestModal
        isOpen={!!bookingProvider}
        onClose={() => setBookingProvider(null)}
        provider={bookingProvider}
      />
    </div>
    </>
  );
};
