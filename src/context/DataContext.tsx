import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Provider,
  Booking,
  Review,
  VerificationRequest,
  Complaint,
  ServiceCategory,
  ServiceType,
  PlatformRules,
  Conversation,
  Message,
  AppNotification,
  ProviderServiceItem,
  PortfolioItem
} from '../types';
import { mockProviders } from '../data/mockProviders';
import { mockBookings } from '../data/mockBookings';
import { mockReviews } from '../data/mockReviews';
import { mockVerifications } from '../data/mockVerifications';
import { mockComplaints } from '../data/mockComplaints';
import { mockCategories } from '../data/mockCategories';
import { mockServiceTypes, defaultPlatformRules } from '../data/mockServiceTypes';
import { mockConversations, mockInitialMessages } from '../data/mockMessages';
import { mockNotifications } from '../data/mockNotifications';

interface DataContextType {
  providers: Provider[];
  bookings: Booking[];
  reviews: Review[];
  verifications: VerificationRequest[];
  complaints: Complaint[];
  categories: ServiceCategory[];
  serviceTypes: ServiceType[];
  platformRules: PlatformRules;
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  notifications: AppNotification[];

  // Provider operations
  toggleFavoriteProvider: (providerId: string) => void;
  updateProviderProfile: (providerId: string, updates: Partial<Provider>) => void;
  addProviderService: (providerId: string, service: Omit<ProviderServiceItem, 'id' | 'providerId'>) => void;
  editProviderService: (providerId: string, serviceId: string, updates: Partial<ProviderServiceItem>) => void;
  deleteProviderService: (providerId: string, serviceId: string) => void;
  duplicateProviderService: (providerId: string, serviceId: string) => void;
  approveProviderService: (providerId: string, serviceId: string) => void;
  rejectProviderService: (providerId: string, serviceId: string, reason: string) => void;
  suspendProviderService: (providerId: string, serviceId: string) => void;
  addPortfolioItem: (providerId: string, item: Omit<PortfolioItem, 'id'>) => void;
  deletePortfolioItem: (providerId: string, itemId: string) => void;

  // Booking operations
  createBooking: (booking: Omit<Booking, 'id' | 'bookingCode' | 'createdAt' | 'status'>) => Booking;
  updateBookingStatus: (bookingId: string, status: Booking['status'], notes?: string) => void;
  settleManualBookingPayment: (
    bookingId: string,
    agreedPrice: number,
    method: 'Cash (Direct)' | 'Telebirr (Direct)' | 'CBE Birr (Direct)' | 'Bank Transfer',
    notes?: string
  ) => void;

  // Review operations
  submitReview: (review: Omit<Review, 'id' | 'createdAt' | 'status' | 'verifiedBooking'>) => void;
  respondToReview: (reviewId: string, responseText: string) => void;
  toggleReviewVisibility: (reviewId: string) => void;

  // Verification operations
  approveVerification: (verificationId: string) => void;
  rejectVerification: (verificationId: string, reason?: string) => void;

  // Complaint operations
  updateComplaintStatus: (complaintId: string, status: Complaint['status'], resolution?: string) => void;

  // Category & Service Type operations
  addCategory: (cat: Omit<ServiceCategory, 'id' | 'providerCount'>) => void;
  updateCategory: (catId: string, updates: Partial<ServiceCategory>) => void;
  reorderCategories: (newOrderedCategories: ServiceCategory[]) => void;
  addServiceType: (type: Omit<ServiceType, 'id'>) => void;
  updateServiceType: (id: string, updates: Partial<ServiceType>) => void;
  deleteServiceType: (id: string) => void;

  // Platform rules operations
  updatePlatformRules: (rules: Partial<PlatformRules>) => void;

  // Message operations
  sendMessage: (conversationId: string, text: string, senderId: string, senderName: string, role: any) => void;
  markConversationAsRead: (conversationId: string) => void;

  // Notification operations
  markNotificationAsRead: (notifId: string) => void;
  markAllNotificationsAsRead: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [providers, setProviders] = useState<Provider[]>(() => {
    const saved = localStorage.getItem('esh_providers');
    return saved ? JSON.parse(saved) : mockProviders;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('esh_bookings');
    return saved ? JSON.parse(saved) : mockBookings;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('esh_reviews');
    return saved ? JSON.parse(saved) : mockReviews;
  });

  const [verifications, setVerifications] = useState<VerificationRequest[]>(() => {
    const saved = localStorage.getItem('esh_verifications');
    return saved ? JSON.parse(saved) : mockVerifications;
  });

  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    const saved = localStorage.getItem('esh_complaints');
    return saved ? JSON.parse(saved) : mockComplaints;
  });

  const [categories, setCategories] = useState<ServiceCategory[]>(() => {
    const saved = localStorage.getItem('esh_categories');
    return saved ? JSON.parse(saved) : mockCategories;
  });

  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>(() => {
    const saved = localStorage.getItem('esh_service_types');
    return saved ? JSON.parse(saved) : mockServiceTypes;
  });

  const [platformRules, setPlatformRules] = useState<PlatformRules>(() => {
    const saved = localStorage.getItem('esh_platform_rules');
    return saved ? JSON.parse(saved) : defaultPlatformRules;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('esh_conversations');
    return saved ? JSON.parse(saved) : mockConversations;
  });

  const [messages, setMessages] = useState<Record<string, Message[]>>(() => {
    const saved = localStorage.getItem('esh_messages');
    return saved ? JSON.parse(saved) : mockInitialMessages;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('esh_notifications');
    return saved ? JSON.parse(saved) : mockNotifications;
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('esh_providers', JSON.stringify(providers));
  }, [providers]);

  useEffect(() => {
    localStorage.setItem('esh_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('esh_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('esh_verifications', JSON.stringify(verifications));
  }, [verifications]);

  useEffect(() => {
    localStorage.setItem('esh_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('esh_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('esh_service_types', JSON.stringify(serviceTypes));
  }, [serviceTypes]);

  useEffect(() => {
    localStorage.setItem('esh_platform_rules', JSON.stringify(platformRules));
  }, [platformRules]);

  useEffect(() => {
    localStorage.setItem('esh_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('esh_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('esh_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Provider operations
  const toggleFavoriteProvider = (providerId: string) => {
    setProviders(prev =>
      prev.map(p => (p.id === providerId ? { ...p, isFavorite: !p.isFavorite } : p))
    );
  };

  const updateProviderProfile = (providerId: string, updates: Partial<Provider>) => {
    setProviders(prev =>
      prev.map(p => (p.id === providerId ? { ...p, ...updates } : p))
    );
  };

  const addProviderService = (providerId: string, service: Omit<ProviderServiceItem, 'id' | 'providerId'>) => {
    const newService: ProviderServiceItem = {
      ...service,
      id: `srv_${Date.now()}`,
      providerId
    };
    setProviders(prev =>
      prev.map(p =>
        p.id === providerId
          ? { ...p, services: [...p.services, newService] }
          : p
      )
    );
  };

  const editProviderService = (providerId: string, serviceId: string, updates: Partial<ProviderServiceItem>) => {
    setProviders(prev =>
      prev.map(p => {
        if (p.id !== providerId) return p;
        return {
          ...p,
          services: p.services.map(s => (s.id === serviceId ? { ...s, ...updates } : s))
        };
      })
    );
  };

  const deleteProviderService = (providerId: string, serviceId: string) => {
    setProviders(prev =>
      prev.map(p => {
        if (p.id !== providerId) return p;
        return {
          ...p,
          services: p.services.filter(s => s.id !== serviceId)
        };
      })
    );
  };

  const duplicateProviderService = (providerId: string, serviceId: string) => {
    setProviders(prev =>
      prev.map(p => {
        if (p.id !== providerId) return p;
        const target = p.services.find(s => s.id === serviceId);
        if (!target) return p;
        const duplicated: ProviderServiceItem = {
          ...target,
          id: `srv_${Date.now()}`,
          name: `${target.name} (Copy)`,
          status: 'DRAFT',
          updatedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        };
        return {
          ...p,
          services: [...p.services, duplicated]
        };
      })
    );
  };

  const approveProviderService = (providerId: string, serviceId: string) => {
    setProviders(prev =>
      prev.map(p => {
        if (p.id !== providerId) return p;
        return {
          ...p,
          services: p.services.map(s => (s.id === serviceId ? { ...s, status: 'APPROVED' as const } : s))
        };
      })
    );
  };

  const rejectProviderService = (providerId: string, serviceId: string, reason: string) => {
    setProviders(prev =>
      prev.map(p => {
        if (p.id !== providerId) return p;
        return {
          ...p,
          services: p.services.map(s => (s.id === serviceId ? { ...s, status: 'REJECTED' as const, rejectionReason: reason } : s))
        };
      })
    );
  };

  const suspendProviderService = (providerId: string, serviceId: string) => {
    setProviders(prev =>
      prev.map(p => {
        if (p.id !== providerId) return p;
        return {
          ...p,
          services: p.services.map(s => (s.id === serviceId ? { ...s, status: 'SUSPENDED' as const } : s))
        };
      })
    );
  };

  const addPortfolioItem = (providerId: string, item: Omit<PortfolioItem, 'id'>) => {
    const newItem: PortfolioItem = {
      ...item,
      id: `port_${Date.now()}`
    };
    setProviders(prev =>
      prev.map(p =>
        p.id === providerId
          ? { ...p, portfolio: [newItem, ...p.portfolio] }
          : p
      )
    );
  };

  const deletePortfolioItem = (providerId: string, itemId: string) => {
    setProviders(prev =>
      prev.map(p =>
        p.id === providerId
          ? { ...p, portfolio: p.portfolio.filter(i => i.id !== itemId) }
          : p
      )
    );
  };

  // Booking operations
  const createBooking = (bookingData: Omit<Booking, 'id' | 'bookingCode' | 'createdAt' | 'status'>): Booking => {
    const randomCode = `ESH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Booking = {
      ...bookingData,
      id: `bk_${Date.now()}`,
      bookingCode: randomCode,
      createdAt: new Date().toISOString(),
      status: 'PENDING'
    };

    setBookings(prev => [newBooking, ...prev]);

    // Add a notification for the customer
    const customerNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      userId: bookingData.customerId,
      title: 'Service Request Sent',
      message: `Your booking ${randomCode} for ${bookingData.serviceName} was sent to ${bookingData.providerName}.`,
      type: 'booking',
      createdAt: new Date().toISOString(),
      isRead: false,
      link: '/dashboard/bookings'
    };

    setNotifications(prev => [customerNotif, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: Booking['status'], notes?: string) => {
    setBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status, ...(notes ? { notes } : {}) } : b))
    );

    // If status changed to COMPLETED, increment provider completedJobs
    if (status === 'COMPLETED') {
      const target = bookings.find(b => b.id === bookingId);
      if (target) {
        setProviders(prev =>
          prev.map(p => (p.id === target.providerId ? { ...p, completedJobs: p.completedJobs + 1 } : p))
        );
      }
    }
  };

  const settleManualBookingPayment = (
    bookingId: string,
    agreedPrice: number,
    method: 'Cash (Direct)' | 'Telebirr (Direct)' | 'CBE Birr (Direct)' | 'Bank Transfer',
    notes?: string
  ) => {
    setBookings(prev =>
      prev.map(b => {
        if (b.id !== bookingId) return b;
        return {
          ...b,
          agreedActualPrice: agreedPrice,
          finalPrice: agreedPrice,
          paymentSettlementMethod: method,
          paymentSettledAt: new Date().toISOString(),
          status: 'PAYMENT_SETTLED_MANUALLY',
          ...(notes ? { notes: b.notes ? `${b.notes} · ${notes}` : notes } : {})
        };
      })
    );

    // Add notification
    const targetBooking = bookings.find(b => b.id === bookingId);
    if (targetBooking) {
      const notif: AppNotification = {
        id: `notif_${Date.now()}`,
        userId: targetBooking.customerId,
        title: 'Payment Settled Manually',
        message: `Direct payment of ETB ${agreedPrice} via ${method} confirmed for booking #${targetBooking.bookingCode}.`,
        type: 'booking',
        createdAt: new Date().toISOString(),
        isRead: false,
        link: '/dashboard/bookings'
      };
      setNotifications(prev => [notif, ...prev]);
    }
  };

  // Review operations
  const submitReview = (reviewData: Omit<Review, 'id' | 'createdAt' | 'status' | 'verifiedBooking'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev_${Date.now()}`,
      createdAt: new Date().toISOString(),
      verifiedBooking: true,
      status: 'published'
    };

    setReviews(prev => [newRev, ...prev]);

    // Recalculate provider average rating & review count
    setProviders(prev =>
      prev.map(p => {
        if (p.id !== reviewData.providerId) return p;
        const currentTotal = p.rating * p.reviewCount;
        const newCount = p.reviewCount + 1;
        const newAvg = Number(((currentTotal + reviewData.rating) / newCount).toFixed(1));
        return { ...p, rating: newAvg, reviewCount: newCount };
      })
    );

    // Mark booking as hasReview if bookingId provided
    if (reviewData.bookingId) {
      setBookings(prev =>
        prev.map(b => (b.id === reviewData.bookingId ? { ...b, hasReview: true } : b))
      );
    }
  };

  const respondToReview = (reviewId: string, responseText: string) => {
    setReviews(prev =>
      prev.map(r =>
        r.id === reviewId
          ? {
              ...r,
              response: {
                comment: responseText,
                createdAt: new Date().toISOString()
              }
            }
          : r
      )
    );
  };

  const toggleReviewVisibility = (reviewId: string) => {
    setReviews(prev =>
      prev.map(r =>
        r.id === reviewId
          ? { ...r, status: r.status === 'hidden' ? 'published' : 'hidden' }
          : r
      )
    );
  };

  // Verification operations
  const approveVerification = (verificationId: string) => {
    setVerifications(prev =>
      prev.map(v => (v.id === verificationId ? { ...v, status: 'APPROVED' } : v))
    );

    const req = verifications.find(v => v.id === verificationId);
    if (req) {
      setProviders(prev =>
        prev.map(p => (p.id === req.providerId ? { ...p, isVerified: true } : p))
      );
    }
  };

  const rejectVerification = (verificationId: string, reason?: string) => {
    setVerifications(prev =>
      prev.map(v =>
        v.id === verificationId
          ? { ...v, status: 'REJECTED', rejectionReason: reason || 'Incomplete documentation' }
          : v
      )
    );
  };

  // Complaint operations
  const updateComplaintStatus = (complaintId: string, status: Complaint['status'], resolution?: string) => {
    setComplaints(prev =>
      prev.map(c =>
        c.id === complaintId
          ? { ...c, status, ...(resolution ? { resolution } : {}) }
          : c
      )
    );
  };

  // Category operations
  const addCategory = (cat: Omit<ServiceCategory, 'id' | 'providerCount'>) => {
    const newCategory: ServiceCategory = {
      ...cat,
      id: `cat_${Date.now()}`,
      providerCount: 0
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const updateCategory = (catId: string, updates: Partial<ServiceCategory>) => {
    setCategories(prev =>
      prev.map(c => (c.id === catId ? { ...c, ...updates } : c))
    );
  };

  const reorderCategories = (newOrderedCategories: ServiceCategory[]) => {
    setCategories(newOrderedCategories);
  };

  const addServiceType = (typeData: Omit<ServiceType, 'id'>) => {
    const newType: ServiceType = {
      ...typeData,
      id: `st_${Date.now()}`
    };
    setServiceTypes(prev => [...prev, newType]);
  };

  const updateServiceType = (id: string, updates: Partial<ServiceType>) => {
    setServiceTypes(prev =>
      prev.map(st => (st.id === id ? { ...st, ...updates } : st))
    );
  };

  const deleteServiceType = (id: string) => {
    setServiceTypes(prev => prev.filter(st => st.id !== id));
  };

  const updatePlatformRules = (newRules: Partial<PlatformRules>) => {
    setPlatformRules(prev => ({ ...prev, ...newRules }));
  };

  // Message operations
  const sendMessage = (conversationId: string, text: string, senderId: string, senderName: string, role: any) => {
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      conversationId,
      senderId,
      senderName,
      senderRole: role,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: true
    };

    setMessages(prev => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMsg]
    }));

    setConversations(prev =>
      prev.map(c =>
        c.id === conversationId
          ? {
              ...c,
              lastMessage: text,
              lastMessageTime: 'Just now'
            }
          : c
      )
    );
  };

  const markConversationAsRead = (conversationId: string) => {
    setConversations(prev =>
      prev.map(c => (c.id === conversationId ? { ...c, unreadCount: 0 } : c))
    );
  };

  // Notification operations
  const markNotificationAsRead = (notifId: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === notifId ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  return (
    <DataContext.Provider
      value={{
        providers,
        bookings,
        reviews,
        verifications,
        complaints,
        categories,
        serviceTypes,
        platformRules,
        conversations,
        messages,
        notifications,
        toggleFavoriteProvider,
        updateProviderProfile,
        addProviderService,
        editProviderService,
        deleteProviderService,
        duplicateProviderService,
        approveProviderService,
        rejectProviderService,
        suspendProviderService,
        addPortfolioItem,
        deletePortfolioItem,
        createBooking,
        updateBookingStatus,
        settleManualBookingPayment,
        submitReview,
        respondToReview,
        toggleReviewVisibility,
        approveVerification,
        rejectVerification,
        updateComplaintStatus,
        addCategory,
        updateCategory,
        reorderCategories,
        addServiceType,
        updateServiceType,
        deleteServiceType,
        updatePlatformRules,
        sendMessage,
        markConversationAsRead,
        markNotificationAsRead,
        markAllNotificationsAsRead
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
