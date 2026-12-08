import { Complaint } from '../types';

export const mockComplaints: Complaint[] = [
  {
    id: 'cmp_301',
    bookingId: 'bk_103',
    bookingCode: 'ESH-2026-0742',
    customerId: 'user_cust_1',
    customerName: 'Dawit Haile',
    providerId: 'prov_gemechu_plumb',
    providerName: 'Gemechu Master Plumbing',
    reason: 'Billing clarification regarding replacement PPR valve fittings',
    details: 'Customer inquired whether the brass ball valve parts cost ETB 250 was included in the primary service fee.',
    status: 'RESOLVED',
    createdAt: '2026-09-13T10:00:00Z',
    resolution: 'Provider provided original hardware store receipt from Geda market; customer acknowledged and settled amicably.'
  },
  {
    id: 'cmp_302',
    bookingId: 'bk_109',
    bookingCode: 'ESH-2026-0610',
    customerId: 'user_cust_2',
    customerName: 'Selamawit Bekele',
    providerId: 'prov_wonji_carpentry',
    providerName: 'Wonji Custom Woodcraft',
    reason: 'Delayed delivery of custom wood shelf',
    details: 'Timber took 2 additional days to cure due to seasonal heavy rain in Wonji area.',
    status: 'UNDER_REVIEW',
    createdAt: '2026-09-24T15:30:00Z',
    resolution: 'Provider has offered 10% courtesy discount upon final delivery this Friday.'
  },
  {
    id: 'cmp_303',
    bookingId: 'bk_115',
    bookingCode: 'ESH-2026-0504',
    customerId: 'user_cust_3',
    customerName: 'Kenenisa Bedada',
    providerId: 'prov_adama_auto',
    providerName: 'Addis-Adama Auto Masters',
    reason: 'Rescheduling conflict for roadside battery check',
    details: 'Mechanic truck had a flat tire on Wonji bypass while en route.',
    status: 'CLOSED',
    createdAt: '2026-09-19T11:00:00Z',
    resolution: 'Backup mobile technician was dispatched within 35 minutes.'
  }
];
