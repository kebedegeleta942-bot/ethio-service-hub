export type UserRole = 'customer' | 'provider' | 'admin';

export type Language = 'en' | 'om' | 'am';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  city: string;
  subCityOrKebele?: string;
  createdAt: string;
  status: 'active' | 'suspended';
}

export interface City {
  id: string;
  name: string;
  nameAm?: string;
  nameOm?: string;
  region: string;
  areas: string[];
  popular?: boolean;
}

export interface ServiceType {
  id: string;
  categoryId: string;
  name: string;
  nameAm?: string;
  nameOm?: string;
  description: string;
  active: boolean;
  estimatedPriceRange?: string;
  suggestedPricingUnit?: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  nameAm: string;
  nameOm: string;
  icon: string;
  description: string;
  providerCount: number;
  popular?: boolean;
  active?: boolean;
  order?: number;
  serviceTypes?: ServiceType[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  dateCompleted: string;
}

export type PricingUnit =
  | 'per_job'
  | 'per_hour'
  | 'per_sqm'
  | 'per_day'
  | 'per_point'
  | 'assessment_based';

export type ServiceApprovalStatus =
  | 'DRAFT'
  | 'PENDING_APPROVAL'
  | 'APPROVED'
  | 'REJECTED'
  | 'SUSPENDED'
  | 'ARCHIVED';

export interface ProviderServiceItem {
  id: string;
  providerId: string;
  name: string;
  description: string;
  category: string;
  serviceTypeId?: string;
  serviceTypeName?: string;
  startingPrice: number; // Starting estimate
  minPrice?: number;     // Min estimated price
  maxPrice?: number;     // Max estimated price
  pricingUnit?: PricingUnit;
  pricingType: 'fixed' | 'hourly' | 'quote' | 'range';
  isNegotiable?: boolean;
  estimatedDuration: string;
  serviceArea?: string;
  requirements?: string;
  notes?: string;
  images?: string[];
  status?: ServiceApprovalStatus;
  rejectionReason?: string;
  active: boolean;
  updatedAt?: string;
}

export interface Provider {
  id: string;
  userId: string;
  businessName: string;
  ownerName: string;
  avatar: string;
  bannerImage?: string;
  isVerified: boolean;
  category: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  city: string;
  address: string;
  serviceAreas: string[];
  startingPrice: number;
  completedJobs: number;
  yearsOfExperience: number;
  responseRate: number; // percentage
  responseTime: string; // e.g. "Within 15 minutes"
  bio: string;
  about: string;
  languages: string[];
  phone: string;
  email: string;
  portfolio: PortfolioItem[];
  services: ProviderServiceItem[];
  workingHours: string;
  businessType: 'individual' | 'registered_company';
  subscriptionPlan?: 'free' | 'pro' | 'business';
  joinedDate: string;
  isFavorite?: boolean;
}

export type BookingStatus =
  | 'REQUESTED'
  | 'PENDING'
  | 'ACCEPTED'
  | 'CONFIRMED'
  | 'SCHEDULED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'PAYMENT_SETTLED_MANUALLY'
  | 'REVIEWED'
  | 'CANCELLED'
  | 'REJECTED';

export interface Booking {
  id: string;
  bookingCode: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  providerId: string;
  providerName: string;
  providerCategory: string;
  providerAvatar: string;
  serviceId: string;
  serviceName: string;
  serviceTypeId?: string;
  scheduledDate: string;
  scheduledTime: string;
  city: string;
  address: string;
  description: string;
  estimatedBudget: number;
  estimateRange?: string;
  pricingUnit?: string;
  isNegotiable?: boolean;
  finalPrice?: number;
  agreedActualPrice?: number;
  paymentSettlementMethod?: 'Cash (Direct)' | 'Telebirr (Direct)' | 'CBE Birr (Direct)' | 'Bank Transfer';
  paymentSettledAt?: string;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
  hasReview?: boolean;
}

export interface PlatformRules {
  allowedPricingUnits: PricingUnit[];
  allowPriceRanges: boolean;
  minAllowedEstimate: number;
  maxAllowedEstimate: number;
  allowNegotiable: boolean;
  requireServiceApproval: boolean;
  providerSubscriptions: {
    free: number;
    pro: number;
    business: number;
  };
  featuredListingFeeWeekly: number;
  searchBoostFee3Days: number;
}

export interface Review {
  id: string;
  bookingId?: string;
  providerId: string;
  customerId: string;
  customerName: string;
  customerAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
  serviceName: string;
  verifiedBooking: boolean;
  response?: {
    comment: string;
    createdAt: string;
  };
  status?: 'published' | 'hidden';
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantRole: UserRole;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  serviceContext?: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'booking' | 'message' | 'review' | 'system' | 'verification';
  createdAt: string;
  isRead: boolean;
  link?: string;
}

export interface VerificationRequest {
  id: string;
  providerId: string;
  providerName: string;
  businessName: string;
  businessType: 'individual' | 'registered_company';
  city: string;
  submittedAt: string;
  documentType: 'TIN / Business License' | 'National ID (Kebele / Fayda)' | 'Trade Certificate';
  documentNumber: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  rejectionReason?: string;
  notes?: string;
}

export interface Complaint {
  id: string;
  bookingId: string;
  bookingCode: string;
  customerId: string;
  customerName: string;
  providerId: string;
  providerName: string;
  reason: string;
  details: string;
  status: 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED' | 'CLOSED';
  createdAt: string;
  resolution?: string;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  city?: string;
  area?: string;
  minRating?: number;
  maxPrice?: number;
  verifiedOnly?: boolean;
  sortBy?: 'recommended' | 'rating' | 'reviews' | 'price_low' | 'price_high' | 'newest';
}
