export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  status: 'active' | 'inactive' | 'maintenance';
  version: string;
  icon?: string;
  url?: string;
  documentation?: string;
  pricing: ToolPricing;
  features: ToolFeature[];
  usage: ToolUsage;
  createdAt: string;
  updatedAt: string;
}

export interface ToolPricing {
  type: 'free' | 'paid' | 'freemium';
  price?: number;
  currency?: string;
  billingCycle?: 'monthly' | 'yearly' | 'per_use';
  freeLimit?: number;
  paidLimit?: number;
}

export interface ToolFeature {
  id: string;
  name: string;
  description: string;
  type: 'core' | 'premium' | 'addon';
  available: boolean;
}

export interface ToolUsage {
  totalUsers: number;
  activeUsers: number;
  totalUsage: number;
  averageUsage: number;
  lastUsed: string;
}

export interface ToolDetails extends Tool {
  users: ToolUser[];
  analytics: ToolAnalytics;
  logs: ToolLog[];
}

export interface ToolUser {
  id: string;
  name: string;
  email: string;
  usageCount: number;
  lastUsed: string;
  status: 'active' | 'inactive';
}

export interface ToolAnalytics {
  toolId: string;
  toolName: string;
  totalUsage: number;
  uniqueUsers: number;
  averageUsagePerUser: number;
  usageByPeriod: {
    period: string;
    usage: number;
    users: number;
  }[];
  popularFeatures: {
    feature: string;
    usage: number;
    percentage: number;
  }[];
  userRetention: {
    period: string;
    retention: number;
  }[];
}

export interface ToolLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface CreateToolRequest {
  name: string;
  description: string;
  category: string;
  version: string;
  icon?: string;
  url?: string;
  documentation?: string;
  pricing: ToolPricing;
  features: Omit<ToolFeature, 'id'>[];
}

export interface UpdateToolRequest {
  name?: string;
  description?: string;
  category?: string;
  status?: 'active' | 'inactive' | 'maintenance';
  version?: string;
  icon?: string;
  url?: string;
  documentation?: string;
  pricing?: ToolPricing;
  features?: Omit<ToolFeature, 'id'>[];
}

export interface ToolsResponse {
  tools: Tool[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}



