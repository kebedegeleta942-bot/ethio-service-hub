import { Review } from '../types';

export const mockReviews: Review[] = [
  {
    id: 'rev_1',
    bookingId: 'bk_103',
    providerId: 'prov_abebe_elec',
    customerId: 'user_cust_1',
    customerName: 'Dawit Haile',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'Abebe arrived within 25 minutes of booking confirmation with proper testing gear. He immediately traced our flickering kitchen circuit to a corroded neutral bus bar and replaced it safely. Very honest pricing and explained everything clearly in Afaan Oromo and Amharic.',
    createdAt: '2026-09-14T11:45:00Z',
    serviceName: 'Electrical Diagnostics & Fault Repair',
    verifiedBooking: true,
    response: {
      comment: 'Thank you Mr. Dawit for your trust. Electrical safety is always our first commitment. Call anytime if you need further load checks!',
      createdAt: '2026-09-14T14:20:00Z'
    },
    status: 'published'
  },
  {
    id: 'rev_2',
    providerId: 'prov_abebe_elec',
    customerId: 'user_cust_2',
    customerName: 'Selamawit Bekele',
    customerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'Installed our 5kVA hybrid solar system in Kebele 02. Worked cleanly, labeled all circuit fuses, and configured the inverter correctly. Highly recommend for any serious solar power installation in Adama.',
    createdAt: '2026-09-02T16:10:00Z',
    serviceName: 'Solar Power & Inverter Backup Setup',
    verifiedBooking: true,
    status: 'published'
  },
  {
    id: 'rev_3',
    providerId: 'prov_abebe_elec',
    customerId: 'user_cust_3',
    customerName: 'Kenenisa Bedada',
    customerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    rating: 4,
    comment: 'Great professional service. Re-wired our workshop breaker panel. Only small delay was sourcing the specific 63A ABB breaker from Addis Ababa, but the job was completed solidly.',
    createdAt: '2026-08-28T09:30:00Z',
    serviceName: 'Full Home Electrical Installation',
    verifiedBooking: true,
    status: 'published'
  },
  {
    id: 'rev_4',
    bookingId: 'bk_103',
    providerId: 'prov_gemechu_plumb',
    customerId: 'user_cust_1',
    customerName: 'Dawit Haile',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'Gemechu fixed a bad burst pipe under our kitchen sink that was threatening to flood the lower floor. Brought his own PPR heat welding iron and had it sealed tight in an hour. Honest and hardworking.',
    createdAt: '2026-09-12T17:00:00Z',
    serviceName: 'Urgent Leak Repair & Clog Removal',
    verifiedBooking: true,
    status: 'published'
  },
  {
    id: 'rev_5',
    providerId: 'prov_adama_clean',
    customerId: 'user_cust_4',
    customerName: 'Hirut Girma',
    customerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'Adama Clean & Shine did an incredible job on our 3-bedroom villa in Bole Sub-city. The team arrived on time with professional vacuum machines and cleaned the kitchen tiles until they sparkled.',
    createdAt: '2026-09-10T15:20:00Z',
    serviceName: 'Standard Home Deep Clean (2-3 Bedrooms)',
    verifiedBooking: true,
    status: 'published'
  },
  {
    id: 'rev_6',
    providerId: 'prov_oromia_tech',
    customerId: 'user_cust_5',
    customerName: 'Yared Teshome',
    customerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'Repaired my laptop motherboard after it suffered water spillage during ASTU exams. They tested each power rail and saved all my project files. Incredible electronics lab right here in Adama!',
    createdAt: '2026-09-08T18:00:00Z',
    serviceName: 'Micro-soldering Motherboard Repair',
    verifiedBooking: true,
    status: 'published'
  }
];
