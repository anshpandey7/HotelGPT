// Basic Auth & Session Simulation
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'General Manager' | 'Front Desk' | 'Revenue Manager';
  propertyId: string;
}

const DEMO_USER: User = {
  id: 'usr_demo_123',
  name: 'Demo Admin',
  email: 'admin@hotelgpt.com',
  role: 'Super Admin',
  propertyId: 'prop_demo_1',
};

// Simulate a session in memory for this demo phase
let currentSession: User | null = null;

export const auth = {
  login: async (email: string, password?: string) => {
    // In a real app, verify credentials via backend API
    return new Promise<User>((resolve) => {
      setTimeout(() => {
        currentSession = DEMO_USER;
        if (typeof window !== 'undefined') {
          localStorage.setItem('hgpt_session', JSON.stringify(DEMO_USER));
        }
        resolve(DEMO_USER);
      }, 800);
    });
  },
  
  logout: async () => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        currentSession = null;
        if (typeof window !== 'undefined') {
          localStorage.removeItem('hgpt_session');
        }
        resolve();
      }, 300);
    });
  },
  
  getSession: (): User | null => {
    if (currentSession) return currentSession;
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('hgpt_session');
      if (saved) {
        currentSession = JSON.parse(saved);
        return currentSession;
      }
    }
    return null;
  }
};
