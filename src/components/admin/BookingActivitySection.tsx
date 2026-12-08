import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, XCircle, ArrowUpRight } from 'lucide-react';

export const BookingActivitySection: React.FC = () => {
  const [filterRange, setFilterRange] = useState<'7d' | '30d' | '90d'>('30d');

  const stats = {
    '7d': {
      requests: 1840,
      accepted: 1720,
      completed: 1530,
      cancelled: 90,
      bars: [
        { label: 'Mon', req: 240, acc: 220, comp: 195, canc: 12 },
        { label: 'Tue', req: 280, acc: 260, comp: 230, canc: 15 },
        { label: 'Wed', req: 290, acc: 275, comp: 245, canc: 14 },
        { label: 'Thu', req: 310, acc: 290, comp: 260, canc: 16 },
        { label: 'Fri', req: 330, acc: 310, comp: 275, canc: 18 },
        { label: 'Sat', req: 220, acc: 205, comp: 185, canc: 9 },
        { label: 'Sun', req: 170, acc: 160, comp: 140, canc: 6 },
      ]
    },
    '30d': {
      requests: 8392,
      accepted: 7840,
      completed: 6927,
      cancelled: 420,
      bars: [
        { label: 'W1', req: 1950, acc: 1820, comp: 1610, canc: 98 },
        { label: 'W2', req: 2080, acc: 1940, comp: 1720, canc: 104 },
        { label: 'W3', req: 2150, acc: 2010, comp: 1775, canc: 108 },
        { label: 'W4', req: 2212, acc: 2070, comp: 1822, canc: 110 },
      ]
    },
    '90d': {
      requests: 24600,
      accepted: 22950,
      completed: 20280,
      cancelled: 1240,
      bars: [
        { label: 'Jul', req: 7400, acc: 6900, comp: 6100, canc: 370 },
        { label: 'Aug', req: 8200, acc: 7650, comp: 6760, canc: 410 },
        { label: 'Sep', req: 9000, acc: 8400, comp: 7420, canc: 460 },
      ]
    }
  }[filterRange];

  const maxVal = Math.max(...stats.bars.map(b => b.req));

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              Booking Activity & Fulfillment
            </h2>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              88.3% Completion Ratio
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Tracking lifecycle volume from customer inquiry to verified job completion.
          </p>
        </div>

        {/* Range Selector */}
        <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto border border-slate-200 dark:border-slate-700/60">
          <button
            type="button"
            onClick={() => setFilterRange('7d')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              filterRange === '7d'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Last 7 Days
          </button>
          <button
            type="button"
            onClick={() => setFilterRange('30d')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              filterRange === '30d'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Last 30 Days
          </button>
          <button
            type="button"
            onClick={() => setFilterRange('90d')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              filterRange === '90d'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Quarter
          </button>
        </div>
      </div>

      {/* KPI Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            <span>Requests</span>
          </div>
          <p className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
            {stats.requests.toLocaleString()}
          </p>
          <span className="text-[10px] text-slate-400">Total inquiries</span>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
            <span>Accepted</span>
          </div>
          <p className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
            {stats.accepted.toLocaleString()}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold">93.4% acceptance</span>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Completed</span>
          </div>
          <p className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
            {stats.completed.toLocaleString()}
          </p>
          <span className="text-[10px] text-emerald-600 font-semibold">Verified fulfilled</span>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
            <XCircle className="w-3.5 h-3.5 text-slate-400" />
            <span>Cancelled</span>
          </div>
          <p className="text-xl font-black text-slate-600 dark:text-slate-300 tabular-nums">
            {stats.cancelled.toLocaleString()}
          </p>
          <span className="text-[10px] text-slate-400">5.0% churn rate</span>
        </div>
      </div>

      {/* Visual Multi-Bar Chart */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Booking Volume by Time Segment</span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-slate-300 dark:bg-slate-700" />
              <span>Inquiries</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-amber-400" />
              <span>Accepted</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600" />
              <span>Completed</span>
            </div>
          </div>
        </div>

        <div className="h-44 flex items-end gap-3 sm:gap-6 pt-6 pb-2 px-2 border-b border-slate-200 dark:border-slate-800">
          {stats.bars.map((bar, idx) => {
            const reqH = (bar.req / maxVal) * 100;
            const accH = (bar.acc / maxVal) * 100;
            const compH = (bar.comp / maxVal) * 100;

            return (
              <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                <div className="w-full flex items-end justify-center gap-1 sm:gap-1.5 h-full">
                  {/* Requests bar */}
                  <div
                    className="w-1/3 bg-slate-200 dark:bg-slate-700 rounded-t transition-all group-hover:opacity-90"
                    style={{ height: `${reqH}%` }}
                    title={`Requests: ${bar.req}`}
                  />
                  {/* Accepted bar */}
                  <div
                    className="w-1/3 bg-amber-400/90 rounded-t transition-all group-hover:opacity-90"
                    style={{ height: `${accH}%` }}
                    title={`Accepted: ${bar.acc}`}
                  />
                  {/* Completed bar */}
                  <div
                    className="w-1/3 bg-emerald-600 rounded-t transition-all group-hover:opacity-90"
                    style={{ height: `${compH}%` }}
                    title={`Completed: ${bar.comp}`}
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 mt-2">
                  {bar.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
