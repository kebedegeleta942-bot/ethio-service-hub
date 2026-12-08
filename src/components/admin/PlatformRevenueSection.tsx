import React, { useState } from 'react';
import {
  TrendingUp,
  HelpCircle,
  ArrowUpRight,
  ShieldAlert,
  DollarSign,
  CreditCard,
  Sparkles,
  Zap,
  RefreshCcw,
  Info
} from 'lucide-react';

export const PlatformRevenueSection: React.FC = () => {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('monthly');

  // Realistic mock revenue figures for ETHIO SERVICEHUB
  const data = {
    daily: {
      total: 'ETB 8,450',
      growth: '+14.2%',
      points: [1200, 1900, 1400, 2200, 1800, 2600, 3100],
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      subscriptions: 'ETB 4,800',
      fees: 'ETB 2,350',
      featured: 'ETB 900',
      boosts: 'ETB 400',
      refunds: '-ETB 0'
    },
    weekly: {
      total: 'ETB 61,450',
      growth: '+12.8%',
      points: [42000, 48000, 53000, 61450],
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      subscriptions: 'ETB 35,600',
      fees: 'ETB 17,100',
      featured: 'ETB 6,000',
      boosts: 'ETB 2,750',
      refunds: '-ETB 500'
    },
    monthly: {
      total: 'ETB 245,800',
      growth: '+11.3%',
      points: [180000, 195000, 210000, 228000, 236000, 245800],
      labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
      subscriptions: 'ETB 142,500',
      fees: 'ETB 68,300',
      featured: 'ETB 24,000',
      boosts: 'ETB 11,000',
      refunds: '-ETB 2,000'
    }
  }[period];

  const maxPoint = Math.max(...data.points);
  const minPoint = Math.min(...data.points) * 0.8;

  // Generate SVG path for smooth line/area chart
  const svgWidth = 600;
  const svgHeight = 160;
  const paddingX = 30;
  const paddingY = 20;

  const pointsCoordinates = data.points.map((val, idx) => {
    const x = paddingX + (idx / (data.points.length - 1)) * (svgWidth - paddingX * 2);
    const y = svgHeight - paddingY - ((val - minPoint) / (maxPoint - minPoint || 1)) * (svgHeight - paddingY * 2);
    return { x, y, val };
  });

  const pathD = pointsCoordinates.reduce((acc, curr, idx) => {
    return idx === 0 ? `M ${curr.x} ${curr.y}` : `${acc} L ${curr.x} ${curr.y}`;
  }, '');

  const areaD = `${pathD} L ${pointsCoordinates[pointsCoordinates.length - 1].x} ${svgHeight - 10} L ${pointsCoordinates[0].x} ${svgHeight - 10} Z`;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs text-left space-y-6">
      {/* Header with Title and Period Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              Platform Revenue
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              <TrendingUp className="w-3 h-3" />
              <span>{data.growth} vs previous period</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Revenue generated exclusively from ServiceHub platform subscriptions, verified tier fees, and listing promotions.
          </p>
        </div>

        {/* Period Selector Tabs */}
        <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto border border-slate-200 dark:border-slate-700/60">
          <button
            type="button"
            onClick={() => setPeriod('daily')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              period === 'daily'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Daily
          </button>
          <button
            type="button"
            onClick={() => setPeriod('weekly')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              period === 'weekly'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Weekly
          </button>
          <button
            type="button"
            onClick={() => setPeriod('monthly')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              period === 'monthly'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Main KPI & Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Total Net Headline */}
        <div className="space-y-3 lg:border-r border-slate-100 dark:border-slate-800 lg:pr-6">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Net Platform Revenue ({period})
          </span>
          <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {data.total}
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Direct operational cash-flow from active providers and verified trade subscriptions across Ethiopia.
          </p>

          {/* CRITICAL Monitization Notice */}
          <div className="p-3 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 rounded-xl flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-300">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold block">Important Revenue Boundary</span>
              <p className="text-[11px] leading-tight text-amber-800 dark:text-amber-300/90">
                Direct service payments between customer and technician are settled locally and are NOT counted as ServiceHub platform revenue.
              </p>
            </div>
          </div>
        </div>

        {/* SVG Area Chart */}
        <div className="lg:col-span-2 relative">
          <div className="h-44 w-full">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              <line x1={paddingX} y1={paddingY} x2={svgWidth - paddingX} y2={paddingY} stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeDasharray="3 3" />
              <line x1={paddingX} y1={svgHeight / 2} x2={svgWidth - paddingX} y2={svgHeight / 2} stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeDasharray="3 3" />
              <line x1={paddingX} y1={svgHeight - paddingY} x2={svgWidth - paddingX} y2={svgHeight - paddingY} stroke="currentColor" className="text-slate-100 dark:text-slate-800" />

              {/* Area */}
              <path d={areaD} fill="url(#revenueGradient)" />

              {/* Line */}
              <path d={pathD} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

              {/* Points */}
              {pointsCoordinates.map((pt, idx) => (
                <g key={idx} className="group cursor-pointer">
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="4"
                    className="fill-white dark:fill-slate-900 stroke-emerald-600 stroke-[2.5]"
                  />
                  {/* Tooltip on point */}
                  <text
                    x={pt.x}
                    y={pt.y - 10}
                    textAnchor="middle"
                    className="text-[9px] font-bold fill-slate-700 dark:fill-slate-200 select-none opacity-80"
                  >
                    ETB {(pt.val / 1000).toFixed(0)}k
                  </text>
                </g>
              ))}

              {/* X Labels */}
              {pointsCoordinates.map((pt, idx) => (
                <text
                  key={`label-${idx}`}
                  x={pt.x}
                  y={svgHeight - 2}
                  textAnchor="middle"
                  className="text-[10px] font-medium fill-slate-400 select-none"
                >
                  {data.labels[idx]}
                </text>
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* Breakdown Stream Cards (Section 24) */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
          Platform Revenue Streams
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {/* Provider Subscriptions */}
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-semibold">Subscriptions</span>
              <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums">
              {data.subscriptions}
            </div>
            <span className="text-[10px] text-slate-400">Pro & Business plans</span>
          </div>

          {/* Platform Fees */}
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-semibold">Lead & Match Fees</span>
              <Zap className="w-3.5 h-3.5 text-blue-600" />
            </div>
            <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums">
              {data.fees}
            </div>
            <span className="text-[10px] text-slate-400">Instant job connections</span>
          </div>

          {/* Featured Listings */}
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-semibold">Featured Listings</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            </div>
            <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums">
              {data.featured}
            </div>
            <span className="text-[10px] text-slate-400">Category top placement</span>
          </div>

          {/* Provider Boosts */}
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-semibold">Provider Boosts</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-purple-600" />
            </div>
            <div className="text-base font-bold text-slate-900 dark:text-white tabular-nums">
              {data.boosts}
            </div>
            <span className="text-[10px] text-slate-400">7-day visibility sparks</span>
          </div>

          {/* Refunds / Adjustments */}
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[11px] font-semibold">Adjustments</span>
              <RefreshCcw className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="text-base font-bold text-slate-600 dark:text-slate-300 tabular-nums">
              {data.refunds}
            </div>
            <span className="text-[10px] text-slate-400">Pro-rated fee refunds</span>
          </div>
        </div>
      </div>
    </div>
  );
};
