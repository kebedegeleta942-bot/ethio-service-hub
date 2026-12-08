import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { ProviderCard } from '../../components/provider/ProviderCard';
import { BookingRequestModal } from '../../components/booking/BookingRequestModal';
import { EmptyState } from '../../components/common/EmptyState';
import { Provider } from '../../types';
import { useNavigate } from 'react-router-dom';

export const CustomerFavoritesPage: React.FC = () => {
  const { providers } = useData();
  const navigate = useNavigate();
  const [bookingProvider, setBookingProvider] = useState<Provider | null>(null);

  const favoriteProviders = providers.filter(p => p.isFavorite);

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Favorite Service Providers
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Quickly re-book your preferred technicians, electricians, and tradespeople in Adama.
        </p>
      </div>

      {favoriteProviders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteProviders.map(provider => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              onRequestBooking={p => setBookingProvider(p)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No favorite providers saved yet"
          description="Click the heart icon on any provider profile in Adama to save them here for quick future booking."
          actionText="Explore Providers"
          onAction={() => navigate('/providers')}
          iconType="favorites"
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
