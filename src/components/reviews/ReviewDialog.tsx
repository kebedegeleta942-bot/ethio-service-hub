import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { RatingStars } from '../common/RatingStars';
import { Booking } from '../../types';

interface ReviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
}

export const ReviewDialog: React.FC<ReviewDialogProps> = ({
  isOpen,
  onClose,
  booking
}) => {
  const { user } = useAuth();
  const { submitReview } = useData();
  const { addToast } = useToast();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!booking) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError('Please provide a brief comment about the service.');
      return;
    }

    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 300));

    submitReview({
      bookingId: booking.id,
      providerId: booking.providerId,
      customerId: user?.id || booking.customerId,
      customerName: user?.name || booking.customerName,
      customerAvatar: user?.avatar,
      rating,
      comment,
      serviceName: booking.serviceName
    });

    setIsSubmitting(false);
    addToast('Review submitted successfully! Thank you for your feedback.', 'success');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="How was your experience?"
      description={`Rate the completed work by ${booking.providerName} for ${booking.serviceName}.`}
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div className="flex flex-col items-center justify-center py-2 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
          <span className="text-xs font-semibold text-slate-500 mb-2">Overall Rating</span>
          <RatingStars
            rating={rating}
            interactive={true}
            size="lg"
            onRatingChange={newRate => setRating(newRate)}
          />
          <span className="text-xs font-bold text-amber-600 dark:text-amber-400 mt-2">
            {rating === 5 && 'Outstanding (5 Stars)'}
            {rating === 4 && 'Very Good (4 Stars)'}
            {rating === 3 && 'Average (3 Stars)'}
            {rating === 2 && 'Below Expectation (2 Stars)'}
            {rating === 1 && 'Poor Experience (1 Star)'}
          </span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Your Review & Feedback
          </label>
          <textarea
            rows={4}
            value={comment}
            onChange={e => {
              setComment(e.target.value);
              if (error) setError('');
            }}
            placeholder="Describe the punctuality, communication, quality of repair, and pricing..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {error && <p className="text-xs text-rose-600 mt-1">{error}</p>}
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
          <Button variant="outline" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" isLoading={isSubmitting}>
            Submit Review
          </Button>
        </div>
      </form>
    </Modal>
  );
};
