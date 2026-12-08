import { Booking, BookingStatus } from '../types';

export const getStatusLabel = (status: BookingStatus): { label: string; colorClass: string } => {
  switch (status) {
    case 'REQUESTED':
    case 'PENDING':
      return { label: 'Requested (Pending)', colorClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' };
    case 'ACCEPTED':
    case 'CONFIRMED':
      return { label: 'Accepted', colorClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' };
    case 'SCHEDULED':
      return { label: 'Scheduled', colorClass: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20' };
    case 'IN_PROGRESS':
      return { label: 'In Progress', colorClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' };
    case 'COMPLETED':
      return { label: 'Work Completed', colorClass: 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/20' };
    case 'PAYMENT_SETTLED_MANUALLY':
      return { label: 'Settled Manually', colorClass: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20' };
    case 'REVIEWED':
      return { label: 'Completed & Reviewed', colorClass: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20' };
    case 'CANCELLED':
      return { label: 'Cancelled', colorClass: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20' };
    case 'REJECTED':
      return { label: 'Declined', colorClass: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20' };
    default:
      return { label: status, colorClass: 'bg-slate-100 text-slate-600' };
  }
};
