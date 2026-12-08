import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { RatingStars } from '../../components/common/RatingStars';
import { ReviewDialog } from '../../components/reviews/ReviewDialog';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { Booking } from '../../types';
import { Star, CheckCircle2 } from 'lucide-react';

export const CustomerReviewsPage: React.FC = () => {
  const { user } = useAuth();
  const { reviews, bookings } = useData();
  const [selectedBookingToReview, setSelectedBookingToReview] = useState<Booking | null>(null);

  // Reviews given by this customer
  const myReviews = reviews.filter(r => r.customerId === user?.id || r.customerId === 'user_cust_1');

  // Completed bookings that haven't been reviewed yet
  const unreviewedBookings = bookings.filter(
    b => (b.customerId === user?.id || b.customerId === 'user_cust_1') &&
      b.status === 'COMPLETED' &&
      !b.hasReview
  );

  return (
    <div className="space-y-8 text-left max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          My Reviews & Ratings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Feedback submitted for completed service jobs across Adama.
        </p>
      </div>

      {/* Pending Reviews Notice if any completed job not reviewed */}
      {unreviewedBookings.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>You have completed jobs ready for review!</span>
          </div>
          <div className="space-y-2">
            {unreviewedBookings.map(bk => (
              <div
                key={bk.id}
                className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-lg border border-amber-200 dark:border-amber-800 text-xs"
              >
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{bk.providerName}</h4>
                  <span className="text-slate-500">{bk.serviceName} · Completed on {bk.scheduledDate}</span>
                </div>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => setSelectedBookingToReview(bk)}
                >
                  Leave Review
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submitted Reviews List */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Past Reviews ({myReviews.length})
        </h2>

        {myReviews.length > 0 ? (
          <div className="space-y-4">
            {myReviews.map(rev => (
              <div
                key={rev.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{rev.serviceName}</h3>
                    <p className="text-xs text-slate-400">
                      Reviewed on {new Date(rev.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <RatingStars rating={rev.rating} size="sm" showScore={true} />
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  "{rev.comment}"
                </p>

                {rev.response && (
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg text-xs space-y-1 border-l-2 border-emerald-600">
                    <span className="font-bold text-slate-700 dark:text-slate-300 text-[11px] block">
                      Provider Response:
                    </span>
                    <p className="text-slate-600 dark:text-slate-400">{rev.response.comment}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No reviews left yet"
            description="When a technician completes your service request, you can rate and review their work here."
            iconType="reviews"
          />
        )}
      </div>

      {/* Review Dialog */}
      <ReviewDialog
        isOpen={!!selectedBookingToReview}
        onClose={() => setSelectedBookingToReview(null)}
        booking={selectedBookingToReview}
      />
    </div>
  );
};
