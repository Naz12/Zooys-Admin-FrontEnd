export interface Visitor {
  id: string;
  sessionId: string;
  ipAddress: string;
  userAgent: string;
  country: string;
  city: string;
  region: string;
  timezone: string;
  language: string;
  device: DeviceInfo;
  browser: BrowserInfo;
  os: OSInfo;
  referrer?: string;
  landingPage: string;
  exitPage?: string;
  pagesVisited: number;
  sessionDuration: number;
  isNewVisitor: boolean;
  isReturningVisitor: boolean;
  timestamp: string;
  lastActivity: string;
}

export interface DeviceInfo {
  type: 'desktop' | 'mobile' | 'tablet';
  brand?: string;
  model?: string;
  screenResolution: string;
  pixelRatio: number;
}

export interface BrowserInfo {
  name: string;
  version: string;
  engine: string;
  isIncognito: boolean;
}

export interface OSInfo {
  name: string;
  version: string;
  architecture: string;
}

export interface VisitorAnalytics {
  totalVisitors: number;
  uniqueVisitors: number;
  newVisitors: number;
  returningVisitors: number;
  averageSessionDuration: number;
  bounceRate: number;
  pagesPerSession: number;
  conversionRate: number;
}

export interface GeographicData {
  country: string;
  region: string;
  city: string;
  visitors: number;
  percentage: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface DemographicData {
  ageGroup: string;
  gender: string;
  visitors: number;
  percentage: number;
}

export interface BehaviorData {
  page: string;
  visitors: number;
  averageTime: number;
  bounceRate: number;
  exitRate: number;
}

export interface TrafficSource {
  source: string;
  medium: string;
  campaign?: string;
  visitors: number;
  percentage: number;
  conversionRate: number;
}

export interface DeviceData {
  device: string;
  visitors: number;
  percentage: number;
  averageSessionDuration: number;
}

export interface VisitorChartData {
  date: string;
  visitors: number;
  uniqueVisitors: number;
  pageViews: number;
  sessions: number;
  bounceRate: number;
}

export interface VisitorsResponse {
  visitors: Visitor[];
  analytics: VisitorAnalytics;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface VisitorFilters {
  dateRange: {
    start: string;
    end: string;
  };
  country?: string;
  device?: string;
  browser?: string;
  os?: string;
  source?: string;
  isNewVisitor?: boolean;
}



