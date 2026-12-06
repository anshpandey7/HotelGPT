export interface Message {
  id: string;
  sender: 'Guest' | 'AI' | 'Staff';
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  guestName: string;
  roomNumber: string;
  status: 'AI Handling' | 'Human Required' | 'Resolved';
  messages: Message[];
  lastActive: string;
}

// Seed data
let conversations: Conversation[] = [
  {
    id: 'CONV-101',
    guestName: 'Sarah Jenkins',
    roomNumber: '402',
    status: 'Human Required',
    lastActive: 'Just now',
    messages: [
      { id: 'm1', sender: 'Guest', content: 'My AC is making a weird noise.', timestamp: '10:05 AM' },
      { id: 'm2', sender: 'AI', content: 'I apologize for the inconvenience. I can create a maintenance request for you. Shall I proceed?', timestamp: '10:05 AM' },
      { id: 'm3', sender: 'Guest', content: 'Yes, please do. And can someone bring up extra towels?', timestamp: '10:06 AM' },
      { id: 'm4', sender: 'AI', content: 'I have dispatched maintenance and housekeeping. However, our system indicates a potential delay. A human agent will assist you shortly.', timestamp: '10:06 AM' }
    ]
  },
  {
    id: 'CONV-102',
    guestName: 'David Lee',
    roomNumber: '315',
    status: 'AI Handling',
    lastActive: '5m ago',
    messages: [
      { id: 'm1', sender: 'Guest', content: 'What time is breakfast served?', timestamp: '09:30 AM' },
      { id: 'm2', sender: 'AI', content: 'Breakfast is served from 6:30 AM to 10:30 AM in the main dining hall on the ground floor.', timestamp: '09:30 AM' }
    ]
  },
  {
    id: 'CONV-103',
    guestName: 'Emma Watson',
    roomNumber: '501',
    status: 'Resolved',
    lastActive: '2h ago',
    messages: [
      { id: 'm1', sender: 'Guest', content: 'Can I get a late checkout tomorrow?', timestamp: '08:00 AM' },
      { id: 'm2', sender: 'AI', content: 'Let me check availability. As a gold member, you are eligible for a complimentary late checkout until 2:00 PM. Would you like me to confirm this?', timestamp: '08:00 AM' },
      { id: 'm3', sender: 'Guest', content: 'Yes, confirm it.', timestamp: '08:02 AM' },
      { id: 'm4', sender: 'AI', content: 'Your late checkout is confirmed for 2:00 PM tomorrow. Enjoy the rest of your stay!', timestamp: '08:02 AM' }
    ]
  }
];

export const guestService = {
  getConversations: async (): Promise<Conversation[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...conversations];
  },

  sendMessage: async (conversationId: string, content: string): Promise<Message> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const newMessage: Message = {
      id: `m${Math.random()}`,
      sender: 'Staff',
      content,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    
    conversations = conversations.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          status: 'Resolved',
          lastActive: 'Just now',
          messages: [...c.messages, newMessage]
        };
      }
      return c;
    });

    return newMessage;
  }
};
