import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Complaint } from '../../types';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

export const AdminComplaintsPage: React.FC = () => {
  const { complaints, updateComplaintStatus } = useData();
  const { addToast } = useToast();

  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [resolutionText, setResolutionText] = useState('');
  const [newStatus, setNewStatus] = useState<Complaint['status']>('RESOLVED');

  const handleOpenResolve = (c: Complaint) => {
    setSelectedComplaint(c);
    setResolutionText(c.resolution || '');
    setNewStatus(c.status === 'OPEN' ? 'UNDER_REVIEW' : 'RESOLVED');
  };

  const handleSaveResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    updateComplaintStatus(selectedComplaint.id, newStatus, resolutionText);
    addToast(`Dispute #${selectedComplaint.bookingCode} updated to ${newStatus}.`, 'success');
    setSelectedComplaint(null);
  };

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Customer Complaints & Dispute Resolution
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Mediate issues between customers and providers to ensure fair resolution.
        </p>
      </div>

      <div className="space-y-4">
        {complaints.map(c => (
          <div
            key={c.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  Booking #{c.bookingCode}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  c.status === 'RESOLVED' || c.status === 'CLOSED'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400'
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400'
                }`}>
                  {c.status}
                </span>
              </div>
              <span className="text-xs text-slate-400">
                Opened {new Date(c.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-3 text-slate-500">
                <span>Customer: <strong className="text-slate-800 dark:text-slate-200">{c.customerName}</strong></span>
                <span>·</span>
                <span>Provider: <strong className="text-slate-800 dark:text-slate-200">{c.providerName}</strong></span>
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-xs pt-1">
                Reason: {c.reason}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {c.details}
              </p>
            </div>

            {c.resolution && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-l-2 border-emerald-600 text-xs space-y-1">
                <span className="font-bold text-slate-700 dark:text-slate-300 text-[11px] block">
                  Platform Mediation Resolution:
                </span>
                <p className="text-slate-600 dark:text-slate-400">{c.resolution}</p>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenResolve(c)}
              >
                Manage Dispute
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Resolution Modal */}
      <Modal
        isOpen={!!selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        title="Mediate Dispute"
        maxWidth="md"
      >
        <form onSubmit={handleSaveResolution} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Update Dispute Status
            </label>
            <select
              value={newStatus}
              onChange={e => setNewStatus(e.target.value as any)}
              className="w-full text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white"
            >
              <option value="OPEN">OPEN (Under Review Required)</option>
              <option value="UNDER_REVIEW">UNDER_REVIEW (Mediation in Progress)</option>
              <option value="RESOLVED">RESOLVED (Resolution Agreed)</option>
              <option value="CLOSED">CLOSED (Case Terminated)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Mediation Notes / Resolution Summary
            </label>
            <textarea
              rows={3}
              value={resolutionText}
              onChange={e => setResolutionText(e.target.value)}
              placeholder="State what was agreed upon between customer and provider in Adama..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setSelectedComplaint(null)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Update Case
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
