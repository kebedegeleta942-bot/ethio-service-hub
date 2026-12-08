import { AppNotification } from '../types';

export const mockNotifications: AppNotification[] = [
  {
    id: 'notif_1',
    userId: 'user_cust_1',
    title: 'Service Request Accepted',
    message: 'Abebe Electrical Services accepted your booking ESH-2026-0891 for Sep 28 at 10:00 AM.',
    type: 'booking',
    createdAt: '2026-09-25T08:35:00Z',
    isRead: false,
    link: '/dashboard/bookings'
  },
  {
    id: 'notif_2',
    userId: 'user_cust_1',
    title: 'New Message from Abebe',
    message: 'Akkam Mr. Dawit, I have the 16A breaker ready. I will arrive at your home in Bole at 10:00 AM sharp.',
    type: 'message',
    createdAt: '2026-09-26T09:15:00Z',
    isRead: false,
    link: '/dashboard/messages'
  },
  {
    id: 'notif_3',
    userId: 'user_cust_1',
    title: 'Booking Reminder Tomorrow',
    message: 'Your service with Abebe Electrical Services is scheduled for Monday at 10:00 AM in Bole Sub-city.',
    type: 'booking',
    createdAt: '2026-09-25T18:00:00Z',
    isRead: true,
    link: '/dashboard/bookings'
  },
  {
    id: 'notif_4',
    userId: 'user_cust_1',
    title: 'Service Completed',
    message: 'Your plumbing repair with Gemechu Master Plumbing was marked as completed. Thank you for using ServiceHub!',
    type: 'review',
    createdAt: '2026-09-12T16:00:00Z',
    isRead: true,
    link: '/dashboard/reviews'
  },
  {
    id: 'notif_5',
    userId: 'user_prov_1',
    title: 'New Service Request',
    message: 'Selamawit Bekele sent a booking request for Solar Power & Inverter Backup Setup in Kebele 02.',
    type: 'booking',
    createdAt: '2026-09-26T06:40:00Z',
    isRead: false,
    link: '/provider/requests'
  }
];
