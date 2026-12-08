import { Conversation, Message } from '../types';

export const mockConversations: Conversation[] = [
  {
    id: 'conv_1',
    participantId: 'prov_abebe_elec',
    participantName: 'Abebe Electrical Services',
    participantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    participantRole: 'provider',
    lastMessage: 'Akkam Mr. Dawit, I have the 16A breaker ready. I will arrive at your home in Bole at 10:00 AM sharp.',
    lastMessageTime: '09:15 AM',
    unreadCount: 1,
    serviceContext: 'Electrical Diagnostics & Fault Repair'
  },
  {
    id: 'conv_2',
    participantId: 'prov_gemechu_plumb',
    participantName: 'Gemechu Master Plumbing',
    participantAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    participantRole: 'provider',
    lastMessage: 'The new PPR pipe joint has been sealed and tested under full water pressure. Let me know if you need anything else!',
    lastMessageTime: 'Sep 12',
    unreadCount: 0,
    serviceContext: 'Urgent Leak Repair'
  },
  {
    id: 'conv_3',
    participantId: 'prov_adama_clean',
    participantName: 'Adama Clean & Shine',
    participantAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    participantRole: 'provider',
    lastMessage: 'Good morning! Our cleaning crew of 3 will bring high-grade steam vacuums for the sofa and carpets.',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    serviceContext: 'Standard Home Deep Clean'
  }
];

export const mockInitialMessages: Record<string, Message[]> = {
  conv_1: [
    {
      id: 'm1_1',
      conversationId: 'conv_1',
      senderId: 'user_cust_1',
      senderName: 'Dawit Haile',
      senderRole: 'customer',
      text: 'Hello Abebe, thank you for confirming my request! Our kitchen main breaker is tripping whenever the injera mitad or kettle runs.',
      timestamp: '08:45 AM',
      isRead: true
    },
    {
      id: 'm1_2',
      conversationId: 'conv_1',
      senderId: 'prov_abebe_elec',
      senderName: 'Abebe Electrical Services',
      senderRole: 'provider',
      text: 'Akkam jirtuu Mr. Dawit! Sounds like either an overloaded 10A breaker or an insulation breakdown in the heating element line. Does it trip immediately upon plugging in?',
      timestamp: '08:52 AM',
      isRead: true
    },
    {
      id: 'm1_3',
      conversationId: 'conv_1',
      senderId: 'user_cust_1',
      senderName: 'Dawit Haile',
      senderRole: 'customer',
      text: 'Yes, almost after 2 seconds. The board makes a faint buzzing sound right before it flips.',
      timestamp: '08:58 AM',
      isRead: true
    },
    {
      id: 'm1_4',
      conversationId: 'conv_1',
      senderId: 'prov_abebe_elec',
      senderName: 'Abebe Electrical Services',
      senderRole: 'provider',
      text: 'Akkam Mr. Dawit, I have the 16A breaker ready. I will arrive at your home in Bole at 10:00 AM sharp.',
      timestamp: '09:15 AM',
      isRead: false
    }
  ],
  conv_2: [
    {
      id: 'm2_1',
      conversationId: 'conv_2',
      senderId: 'user_cust_1',
      senderName: 'Dawit Haile',
      senderRole: 'customer',
      text: 'Hello Gemechu, can you inspect the kitchen sink pipe this afternoon?',
      timestamp: 'Sep 12, 10:15 AM',
      isRead: true
    },
    {
      id: 'm2_2',
      conversationId: 'conv_2',
      senderId: 'prov_gemechu_plumb',
      senderName: 'Gemechu Master Plumbing',
      senderRole: 'provider',
      text: 'The new PPR pipe joint has been sealed and tested under full water pressure. Let me know if you need anything else!',
      timestamp: 'Sep 12, 03:40 PM',
      isRead: true
    }
  ]
};
