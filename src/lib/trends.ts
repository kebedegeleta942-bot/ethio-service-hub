export interface Delta {
  text: string;
  tone: 'up' | 'down' | 'warn' | 'flat';
}

/**
 * Splits a date range into equal buckets and sums `getValue` for the items in each.
 * Used to draw sparklines from real records. If `range` is omitted, the range of
 * `items` themselves is used. Returns [] when there is not enough data to draw a trend.
 */
export function bucketSeries<T>(
  items: T[],
  getDate: (item: T) => string | undefined,
  options: {
    buckets?: number;
    getValue?: (item: T) => number;
    range?: [number, number];
  } = {}
): number[] {
  const { buckets = 8, getValue = () => 1, range } = options;

  const dated = items
    .map(item => ({ item, time: Date.parse(getDate(item) ?? '') }))
    .filter(entry => Number.isFinite(entry.time));

  const min = range ? range[0] : Math.min(...dated.map(d => d.time));
  const max = range ? range[1] : Math.max(...dated.map(d => d.time));
  if (!dated.length || !Number.isFinite(min) || !Number.isFinite(max) || max <= min) return [];

  const size = (max - min) / buckets;
  const series = new Array<number>(buckets).fill(0);
  for (const { item, time } of dated) {
    if (time < min || time > max) continue;
    const index = Math.min(buckets - 1, Math.floor((time - min) / size));
    series[index] += getValue(item);
  }
  return series.some(v => v > 0) ? series : [];
}

/** Date range (ms) covering all items, for sharing one x-axis across several sparklines. */
export function dateRangeOf<T>(items: T[], getDate: (item: T) => string | undefined): [number, number] | undefined {
  const times = items.map(i => Date.parse(getDate(i) ?? '')).filter(Number.isFinite);
  if (times.length < 2) return undefined;
  return [Math.min(...times), Math.max(...times)];
}

/** "+12% vs previous period" style delta from the last two buckets of a series. */
export function deltaFromSeries(series: number[], label = 'vs previous period'): Delta | undefined {
  if (series.length < 2) return undefined;
  const last = series[series.length - 1];
  const prev = series[series.length - 2];
  if (prev === 0) return undefined;
  const pct = Math.round(((last - prev) / prev) * 100);
  if (pct === 0) return { text: `No change ${label}`, tone: 'flat' };
  return { text: `${pct > 0 ? '+' : ''}${pct}% ${label}`, tone: pct > 0 ? 'up' : 'down' };
}
