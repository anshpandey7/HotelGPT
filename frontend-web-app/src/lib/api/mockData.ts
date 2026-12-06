export const DEMO_METRICS = {
  occupancy: 84, // percentage
  occupancyTrend: 5.4,
  adr: 248.5, // Average Daily Rate in USD
  adrTrend: 3.8,
  revpar: 208.74, // Revenue Per Available Room
  revparTrend: 9.2,
  totalRevenue: 23800, // Today's revenue
  totalRevenueTrend: 6.3,
  roomsReady: 34,
  roomsDirty: 12,
  maintenanceIssues: 3,
  aiTasksCompleted: 148,
};

export const DEMO_REVENUE_CHART: Array<{ time: string; revenue: number; bookings: number }> = [
  { time: 'Mon', revenue: 14200, bookings: 96 },
  { time: 'Tue', revenue: 15800, bookings: 108 },
  { time: 'Wed', revenue: 17400, bookings: 114 },
  { time: 'Thu', revenue: 18940, bookings: 126 },
  { time: 'Fri', revenue: 21600, bookings: 142 },
  { time: 'Sat', revenue: 23800, bookings: 152 },
  { time: 'Sun', revenue: 16800, bookings: 104 },
];

export const DEMO_AI_INSIGHTS: Array<{ id: number; agent: string; message: string; confidence: number; actionType: string }> = [
  {
    id: 1,
    agent: 'Revenue Agent',
    message: 'Weekend occupancy is pacing 14% above forecast. Recommend raising Deluxe Suite rates by 12% for Fri–Sun.',
    confidence: 0.94,
    actionType: 'rate_adjustment',
  },
  {
    id: 2,
    agent: 'Housekeeping Agent',
    message: '12 check-outs clustered between 10:30–11:30 AM on Floor 4. Reallocate 2 attendants from Floor 2 to avoid check-in delays.',
    confidence: 0.91,
    actionType: 'staff_reallocation',
  },
  {
    id: 3,
    agent: 'Concierge Agent',
    message: 'VIP guest arriving in Suite 501 prefers hypoallergenic pillows and airport pickup at 6:00 PM. Pre-assign room and confirm transfer.',
    confidence: 0.88,
    actionType: 'vip_prep',
  },
];
