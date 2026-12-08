import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { RatingStars } from '../../components/common/RatingStars';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { MessageSquare, Star } from 'lucide-react';

export const ProviderReviewsPage: React.FC = () => {
  const { user } = useAuth();
  const { providers, reviews, respondToReview } = useData();
  const { addToast } = useToast();

  const currentProvider = providers.find(p => p.userId === user?.id) || providers[0];
  const providerReviews = reviews.filter(r => r.providerId === currentProvider.id);

  const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !replyingReviewId) return;

    respondToReview(replyingReviewId, replyText.trim());
    addToast('Response posted to client review!', 'success');
    setReplyingReviewId(null);
    setReplyText('');
  };

  return (
    <div className="space-y-6 text-left max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Customer Reviews & Feedback
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Client ratings, testimonials, and public responses.
        </p>
      </div>

      {/* Ratings summary header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex items-center justify-between flex-wrap gap-4">
        <div className="space-y-1">
          <span className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
            {currentProvider.rating.toFixed(1)} / 5.0
          </span>
          <div className="flex items-center gap-2">
            <RatingStars rating={currentProvider.rating} size="md" />
            <span className="text-xs text-slate-500 font-medium">
              ({currentProvider.reviewCount} total customer reviews)
            </span>
          </div>
        </div>

        <div className="text-xs text-slate-500 max-w-sm">
          A high average rating elevates your listing to the top of search rankings across Adama.
        </div>
      </div>

      {/* Review cards */}
      <div className="space-y-4">
        {providerReviews.map(rev => (
          <div
            key={rev.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{rev.customerName}</h4>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                  <span>{new Date(rev.createdAt).toLocaleDateString()}</span>
                  <span>·</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{rev.serviceName}</span>
                </div>
              </div>
              <RatingStars rating={rev.rating} size="sm" />
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              "{rev.comment}"
            </p>

            {rev.response ? (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-l-2 border-amber-500 text-xs space-y-1">
                <span className="font-bold text-slate-700 dark:text-slate-300 text-[11px] block">
                  Your Public Reply:
                </span>
                <p className="text-slate-600 dark:text-slate-400">{rev.response.comment}</p>
              </div>
            ) : (
              <div className="pt-2">
                <button
                  onClick={() => setReplyingReviewId(rev.id)}
                  className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Reply to this review</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Reply Modal */}
      <Modal
        isOpen={!!replyingReviewId}
        onClose={() => setReplyingReviewId(null)}
        title="Reply to Customer Review"
        maxWidth="md"
      >
        <form onSubmit={handleSendReply} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Your Response
            </label>
            <textarea
              rows={3}
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              placeholder="Thank the customer, clarify details, or offer future service..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setReplyingReviewId(null)}>
              Cancel
            </Button>
            <Button variant="secondary" type="submit">
              Post Reply
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
