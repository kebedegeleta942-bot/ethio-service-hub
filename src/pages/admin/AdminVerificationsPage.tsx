import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { VerificationRequest } from '../../types';
import { Modal } from '../../components/common/Modal';
import { Button } from '../../components/common/Button';
import { ShieldCheck, Check, X, FileText, MapPin } from 'lucide-react';

export const AdminVerificationsPage: React.FC = () => {
  const { verifications, approveVerification, rejectVerification } = useData();
  const { addToast } = useToast();

  const [selectedVerif, setSelectedVerif] = useState<VerificationRequest | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectModalOpen, setRejectModalOpen] = useState(false);

  const handleApprove = (id: string, name: string) => {
    approveVerification(id);
    addToast(`${name} has been verified! Provider now has the Verified badge across ServiceHub.`, 'success');
  };

  const handleOpenReject = (v: VerificationRequest) => {
    setSelectedVerif(v);
    setRejectReason('');
    setRejectModalOpen(true);
  };

  const handleConfirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVerif) return;
    rejectVerification(selectedVerif.id, rejectReason || 'Document could not be verified with trade registry');
    addToast('Verification request rejected.', 'info');
    setRejectModalOpen(false);
  };

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Provider Credential Verifications
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Review trade licenses, national IDs, and TVET certificates to grant the official platform badge.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Verification Queue ({verifications.length} total)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="table-modern w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold">
              <tr>
                <th scope="col" className="py-3 px-4">Provider / Business</th>
                <th scope="col" className="py-3 px-4">Document Type</th>
                <th scope="col" className="py-3 px-4">Number / ID</th>
                <th scope="col" className="py-3 px-4">City</th>
                <th scope="col" className="py-3 px-4">Submitted</th>
                <th scope="col" className="py-3 px-4 text-center">Status</th>
                <th scope="col" className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {verifications.map(v => (
                <tr key={v.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                    <div>{v.businessName}</div>
                    <span className="text-[11px] font-normal text-slate-500">{v.providerName}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300">
                    <span className="flex items-center gap-1.5 font-medium">
                      <FileText className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {v.documentType}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-400">
                    {v.documentNumber}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {v.city}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">
                    {new Date(v.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      v.status === 'APPROVED'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400'
                        : v.status === 'REJECTED'
                        ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400'
                    }`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {v.status === 'PENDING' ? (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleApprove(v.id, v.businessName)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleOpenReject(v)}
                          className="px-2.5 py-1 border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 rounded-lg text-xs cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-400">Resolved</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reject Modal */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Reject Verification Request"
        maxWidth="md"
      >
        <form onSubmit={handleConfirmReject} className="space-y-4 text-left">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Explain to <strong className="text-slate-900 dark:text-white">{selectedVerif?.businessName}</strong> why this credential could not be verified.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Reason for Rejection
            </label>
            <textarea
              rows={3}
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
              placeholder="e.g. Expired TIN certificate or blurry photograph..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              required
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setRejectModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" type="submit">
              Confirm Rejection
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
