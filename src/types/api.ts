export interface DashboardMetrics {
  totalMentions: {
    value: number;
    formatted: string;
    trend: string;
    trendValue: number;
  };
  highAlerts: {
    value: number;
    formatted: string;
    trend: string;
    trendValue: number;
  };
  activeSources: {
    value: number;
    formatted: string;
    trend: string;
    trendValue: number;
  };
  sentimentShift: {
    value: number;
    formatted: string;
    trend: string;
    trendValue: number;
  };
  sparklineData: { value: number }[];
}

export interface Post {
  id: string;
  time: string;
  timestamp: number;
  source: string;
  author: string;
  content: string;
  keyword: string;
  hashtags: string[];
  sentiment: number; // -1 to 1
  risk: 'critical' | 'high' | 'medium' | 'low';
  location?: string;
  engagement: {
    likes?: number;
    shares?: number;
    comments?: number;
    views?: number;
  };
}

export interface Alert {
  id: string;
  title: string;
  description?: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  source: string;
  time: string;
  timestamp: number;
  status: 'new' | 'acknowledged' | 'investigating' | 'resolved';
}

export interface ActivityFeedItem {
  id: string;
  content: string;
  time: string;
  timestamp: number;
}

export interface MapIncident {
  id: string;
  pos: [number, number]; // [lat, lng]
  label: string;
  intensity: 'critical' | 'high' | 'medium' | 'low';
  city: string;
  country: string;
  mentionCount: number;
  riskScore: number;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail: string;
  platform: string;
  timestamp: number;
  ocrText: string[];
  detectedFacesCount: number;
  objectsDetected: string[];
  confidenceScore: number;
}

export interface HierarchyNode {
  name: string;
  attributes?: {
    type?: string;
    platform?: string;
    mentions?: string;
    size?: string;
    [key: string]: string | undefined;
  };
  children?: HierarchyNode[];
}

export interface ChartData {
  mentionsOverTime: { time: string; mentions: number }[];
  sentimentTrend: { time: string; positive: number; negative: number; neutral: number }[];
  topHashtags: { name: string; count: number }[];
  topKeywords: { name: string; count: number }[];
  platformDistribution: { platform: string; count: number }[];
  riskDistribution: { risk: string; count: number }[];
  countryDistribution: { country: string; count: number }[];
}
