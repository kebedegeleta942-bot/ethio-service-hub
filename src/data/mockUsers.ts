import { User } from '../types';

export const mockUsers: User[] = [
  {
    id: 'user_cust_1',
    name: 'Dawit Haile',
    email: 'dawit.haile@gmail.com',
    phone: '+251 91 123 4567',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
    city: 'Adama',
    subCityOrKebele: 'Bole Sub-city',
    createdAt: '2025-08-14T10:00:00Z',
    status: 'active'
  },
  {
    id: 'user_cust_2',
    name: 'Selamawit Bekele',
    email: 'selam.bekele@gmail.com',
    phone: '+251 92 345 6789',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=256',
    city: 'Adama',
    subCityOrKebele: 'Kebele 02 (Center)',
    createdAt: '2025-10-02T14:30:00Z',
    status: 'active'
  },
  {
    id: 'user_prov_1',
    name: 'Abebe Kebede',
    email: 'abebe.electrical@gmail.com',
    phone: '+251 91 222 3344',
    role: 'provider',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256',
    city: 'Adama',
    subCityOrKebele: 'Posta Bet',
    createdAt: '2024-05-10T08:00:00Z',
    status: 'active'
  },
  {
    id: 'user_prov_2',
    name: 'Gemechu Desta',
    email: 'gemechu.plumbing@gmail.com',
    phone: '+251 94 555 6677',
    role: 'provider',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256',
    city: 'Adama',
    subCityOrKebele: 'Geda Area',
    createdAt: '2024-06-15T09:20:00Z',
    status: 'active'
  },
  {
    id: 'user_prov_3',
    name: 'Bethelhem Solomon',
    email: 'adama.clean@gmail.com',
    phone: '+251 91 777 8899',
    role: 'provider',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256',
    city: 'Adama',
    subCityOrKebele: 'Boku Shenen',
    createdAt: '2024-08-01T11:15:00Z',
    status: 'active'
  },
  {
    id: 'user_admin_1',
    name: 'Meron Tadesse',
    email: 'admin@ethioservicehub.com',
    phone: '+251 91 100 0001',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=256',
    city: 'Adama',
    subCityOrKebele: 'ASTU Campus Zone',
    createdAt: '2024-01-01T00:00:00Z',
    status: 'active'
  }
];
