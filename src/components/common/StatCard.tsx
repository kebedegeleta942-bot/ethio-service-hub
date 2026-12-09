import React from 'react';
import { ArrowDownRight, ArrowUpRight, Minus, type LucideIcon } from 'lucide-react';
import { Sparkline } from './Sparkline';
import { CountUp } from './CountUp';
import type { Delta } from '../../lib/trends';

type Tone = 'emerald' | 'amber' | 'blue' | 'rose' | 'teal' | 'slate';

// Full class names so Tailwind can detect them
const TONES: Record<Tone, { icon: string; spark: string; border: string }> = {
  emerald: { icon: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400', spark: 'text-emerald-500', border: 'hover:border-emerald-500/40' },
  amber: { icon: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400', spark: 'text-amber-500', border: 'hover:border-amber-500/40' },
  blue: { icon: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400', spark: 'text-blue-500', border: 'hover:border-blue-500/40' },
  rose: { icon: 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400', spark: 'text-rose-500', border: 'hover:border-rose-500/40' },
  teal: { icon: 'bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400', spark: 'text-teal-500', border: 'hover:border-teal-500/40' },
  slate: { icon: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300', spark: 'text-slate-500', border: 'hover:border-slate-400/50' }
};

const DELTA_STYLES: Record<Delta['tone'], string> = {
  up: 'text-emerald-700 dark:text-emerald-400',
  down: 'text-rose-600 dark:text-rose-400',
  warn: 'text-amber-700 dark:text-amber-400',
  flat: 'text-slate-500 dark:text-slate-400'
};

interface StatCardProps {
  label: string;
  /** Numbers count up when first visible; strings are shown as they are (e.g. formatted currency). */
  value: number | string;
  decimals?: number;
  suffix?: string;
  icon: LucideIcon;
  tone?: Tone;
  hint?: string;
  delta?: Delta;
  /** Trend points for the sparkline. Hidden if fewer than 2 points. */
  spark?: number[];
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  decimals = 0,
  suffix = '',
  icon: Icon,
  tone = 'emerald',
  hint,
  delta,
  spark,
  className = ''
}) => {
  const styles = TONES[tone];
  const DeltaIcon = delta?.tone === 'up' ? ArrowUpRight : delta?.tone === 'down' ? ArrowDownRight : Minus;

  return (
    <div
      className={`card-lift bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${styles.border} rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col text-left ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider leading-snug">
          {label}
        </span>
        <span className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${styles.icon}`}>
          <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
        </span>
      </div>

      <p className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight tabular-nums font-display">
        {typeof value === 'number' ? <CountUp value={value} decimals={decimals} suffix={suffix} /> : value}
      </p>

      {(delta || hint) && (
        <p className="mt-1 text-xs flex items-center gap-1 flex-wrap">
          {delta && (
            <span className={`inline-flex items-center gap-0.5 font-semibold ${DELTA_STYLES[delta.tone]}`}>
              <DeltaIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {delta.text}
            </span>
          )}
          {!delta && hint && <span className="text-slate-500 dark:text-slate-400">{hint}</span>}
        </p>
      )}

      {spark && spark.length >= 2 && (
        <div className={`mt-3 -mb-1 ${styles.spark}`}>
          <Sparkline data={spark} />
        </div>
      )}
    </div>
  );
};
