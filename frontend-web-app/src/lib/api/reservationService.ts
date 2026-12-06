export interface Reservation {
  id: string;
  guestName: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  status: 'Confirmed' | 'Pending' | 'Checked In' | 'Checked Out' | 'Cancelled';
  price: number;
}

// Seed data
let reservations: Reservation[] = [
  { id: 'RES-1001', guestName: 'Aisha Khan', roomType: 'Deluxe Suite', checkIn: '2026-08-12', checkOut: '2026-08-15', status: 'Confirmed', price: 45000 },
  { id: 'RES-1002', guestName: 'Rahul Sharma', roomType: 'Standard Room', checkIn: '2026-08-10', checkOut: '2026-08-12', status: 'Checked In', price: 15000 },
  { id: 'RES-1003', guestName: 'Priya Patel', roomType: 'Ocean View', checkIn: '2026-08-15', checkOut: '2026-08-20', status: 'Pending', price: 60000 },
  { id: 'RES-1004', guestName: 'Michael Smith', roomType: 'Standard Room', checkIn: '2026-08-11', checkOut: '2026-08-14', status: 'Confirmed', price: 22500 },
  { id: 'RES-1005', guestName: 'Neha Gupta', roomType: 'Executive Suite', checkIn: '2026-08-08', checkOut: '2026-08-10', status: 'Checked Out', price: 50000 },
];

export const reservationService = {
  getReservations: async (): Promise<Reservation[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...reservations];
  },
  
  createReservation: async (data: Omit<Reservation, 'id' | 'status'>): Promise<Reservation> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newReservation: Reservation = {
      ...data,
      id: `RES-${1000 + reservations.length + 1}`,
      status: 'Confirmed'
    };
    reservations = [newReservation, ...reservations];
    return newReservation;
  },

  deleteReservation: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    reservations = reservations.filter(r => r.id !== id);
  }
};
