import { Provider, SearchFilters } from '../types';

/**
 * Provider Service Layer
 * Currently operates over reactive memory/mock data.
 * Ready for drop-in replacement with real backend API routes (e.g. GET /api/providers).
 */

export const filterAndSortProviders = (
  providers: Provider[],
  filters: SearchFilters
): Provider[] => {
  let result = [...providers];

  if (filters.query && filters.query.trim()) {
    const q = filters.query.toLowerCase().trim();
    result = result.filter(
      p =>
        p.businessName.toLowerCase().includes(q) ||
        p.ownerName.toLowerCase().includes(q) ||
        p.specialties.some(s => s.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q) ||
        p.bio.toLowerCase().includes(q)
    );
  }

  if (filters.category && filters.category !== 'all') {
    result = result.filter(p => p.category === filters.category);
  }

  if (filters.city && filters.city !== 'all') {
    result = result.filter(p => p.city.toLowerCase() === filters.city!.toLowerCase());
  }

  if (filters.area && filters.area !== 'all') {
    result = result.filter(p => p.serviceAreas.some(a => a.toLowerCase().includes(filters.area!.toLowerCase())));
  }

  if (filters.minRating) {
    result = result.filter(p => p.rating >= filters.minRating!);
  }

  if (filters.maxPrice) {
    result = result.filter(p => p.startingPrice <= filters.maxPrice!);
  }

  if (filters.verifiedOnly) {
    result = result.filter(p => p.isVerified);
  }

  // Sorting
  switch (filters.sortBy) {
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'reviews':
      result.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case 'price_low':
      result.sort((a, b) => a.startingPrice - b.startingPrice);
      break;
    case 'price_high':
      result.sort((a, b) => b.startingPrice - a.startingPrice);
      break;
    case 'newest':
      result.sort((a, b) => b.completedJobs - a.completedJobs);
      break;
    case 'recommended':
    default:
      // Weight verified, then rating, then reviews
      result.sort((a, b) => {
        if (a.isVerified !== b.isVerified) return a.isVerified ? -1 : 1;
        return b.rating * b.reviewCount - a.rating * a.reviewCount;
      });
      break;
  }

  return result;
};
