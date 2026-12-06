import { DEMO_METRICS, DEMO_REVENUE_CHART, DEMO_AI_INSIGHTS } from './mockData';

// Abstracted dashboard service
// This can later be swapped to use axios/fetch pointing to the backend

export const dashboardService = {
  getKPIs: async () => {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => resolve(DEMO_METRICS), 400);
    });
  },
  
  getRevenueData: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(DEMO_REVENUE_CHART), 500);
    });
  },
  
  getAIInsights: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(DEMO_AI_INSIGHTS), 600);
    });
  }
};
