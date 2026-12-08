import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { ProviderCard } from '../../components/provider/ProviderCard';
import { BookingRequestModal } from '../../components/booking/BookingRequestModal';
import { Provider } from '../../types';
import { ArrowLeft, MapPin } from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';

export const CategoryDetailPage: React.FC = () => {
  const { category: categorySlug } = useParams<{ category: string }>();
  const { categories, providers } = useData();
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [bookingProvider, setBookingProvider] = useState<Provider | null>(null);

  const category = categories.find(c => c.slug === categorySlug) || categories[0];

  let matchingProviders = providers.filter(p => p.category === category.slug || p.category === category.id);
  if (selectedArea !== 'all') {
    matchingProviders = matchingProviders.filter(p =>
      p.serviceAreas.some(a => a.toLowerCase().includes(selectedArea.toLowerCase()))
    );
  }

  const areas = ['All Areas', 'Bole Sub-city', 'Kebele 02 (Center)', 'Posta Bet', 'Wonji Road', 'Boku Shenen'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      {/* Breadcrumb */}
      <div>
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Categories</span>
        </Link>

        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {category.name}
          </h1>
          <p className="text-xs font-medium text-slate-500">
            {category.nameAm} · {category.nameOm}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Filter by Area in Adama */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0">Filter by Adama Area:</span>
        <div className="flex items-center gap-1.5 shrink-0">
          {areas.map(area => (
            <button
              key={area}
              onClick={() => setSelectedArea(area === 'All Areas' ? 'all' : area)}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                (selectedArea === 'all' && area === 'All Areas') || selectedArea === area
                  ? 'bg-emerald-700 text-white font-bold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {area}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs text-slate-500 font-medium">
        Showing <span className="font-bold text-slate-900 dark:text-white tabular-nums">{matchingProviders.length}</span> verified professionals in Adama
      </div>

      {/* Providers Grid */}
      {matchingProviders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchingProviders.map(provider => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              onRequestBooking={p => setBookingProvider(p)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No providers found in this area"
          description="Try selecting 'All Areas' or check back soon as more verified specialists join our Adama network."
          actionText="Show All Areas"
          onAction={() => setSelectedArea('all')}
          iconType="search"
        />
      )}

      {/* Booking Modal */}
      <BookingRequestModal
        isOpen={!!bookingProvider}
        onClose={() => setBookingProvider(null)}
        provider={bookingProvider}
      />
    </div>
  );
};
