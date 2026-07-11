import { DashboardMetrics, ChartData } from '../types/api';

export const mockDashboardMetrics: DashboardMetrics = {
  totalMentions: {
    value: 14203,
    formatted: "14,203",
    trend: "+12% 1h",
    trendValue: 12,
  },
  highAlerts: {
    value: 8,
    formatted: "8",
    trend: "+2 1h",
    trendValue: 2,
  },
  activeSources: {
    value: 124,
    formatted: "124",
    trend: "Stable",
    trendValue: 0,
  },
  sentimentShift: {
    value: -15,
    formatted: "-15%",
    trend: "Negative trend",
    trendValue: -15,
  },
  sparklineData: [
    { value: 40 }, { value: 30 }, { value: 45 }, { value: 50 }, { value: 35 }, { value: 60 }, { value: 80 }
  ],
};

export const mockChartData: ChartData = {
  mentionsOverTime: Array.from({ length: 24 }).map((_, i) => ({
    time: `${String(i).padStart(2, '0')}:00`,
    mentions: Math.floor(Math.random() * 500) + 100,
  })),
  sentimentTrend: Array.from({ length: 24 }).map((_, i) => ({
    time: `${String(i).padStart(2, '0')}:00`,
    positive: Math.floor(Math.random() * 40),
    negative: Math.floor(Math.random() * 30),
    neutral: Math.floor(Math.random() * 30),
  })),
  topHashtags: [
    { name: '#breach', count: 4200 },
    { name: '#leak', count: 3100 },
    { name: '#ransomware', count: 2800 },
    { name: '#phishing', count: 1500 },
    { name: '#zeroDay', count: 1200 },
  ],
  topKeywords: [
    { name: 'OPERATION_ZERO', count: 3200 },
    { name: 'MainCorp', count: 2800 },
    { name: 'credentials', count: 1900 },
    { name: 'botnet', count: 1400 },
    { name: 'C2 server', count: 900 },
  ],
  platformDistribution: [
    { platform: 'Twitter', count: 4500 },
    { platform: 'Telegram', count: 3800 },
    { platform: 'Reddit', count: 2100 },
    { platform: 'Darkweb', count: 1800 },
    { platform: 'Mastodon', count: 1200 },
    { platform: 'GitHub', count: 803 },
  ],
  riskDistribution: [
    { risk: 'critical', count: 15 },
    { risk: 'high', count: 45 },
    { risk: 'medium', count: 120 },
    { risk: 'low', count: 320 },
  ],
  countryDistribution: [
    { country: 'United States', count: 3500 },
    { country: 'Russia', count: 2800 },
    { country: 'China', count: 2100 },
    { country: 'United Kingdom', count: 1500 },
    { country: 'Germany', count: 1100 },
  ]
};
