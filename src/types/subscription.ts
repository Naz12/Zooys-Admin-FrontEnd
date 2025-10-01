export interface Subscription {
  id: string;
  userId: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  planId: string;
  plan: {
    id: string;
    name: string;
    price: number;
    currency: string;
    billingCycle: string;
  };
  status: 'active' | 'cancelled' | 'paused' | 'expired' | 'pending';
  startDate: string;
  endDate?: string;
  nextBillingDate?: string;
  amount: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly' | 'lifetime';
  paymentMethod: string;
  autoRenew: boolean;
  createdAt: string;
  updatedAt: string;
  cancelledAt?: string;
  pausedAt?: string;
  resumedAt?: string;
}

export interface SubscriptionDetails extends Subscription {
  history: SubscriptionHistory[];
  payments: Payment[];
  usage: SubscriptionUsage[];
}

export interface SubscriptionHistory {
  id: string;
  action: 'created' | 'activated' | 'cancelled' | 'paused' | 'resumed' | 'upgraded' | 'downgraded';
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  paymentMethod: string;
  transactionId: string;
  paidAt: string;
  description: string;
}

export interface SubscriptionUsage {
  id: string;
  toolId: string;
  toolName: string;
  usageCount: number;
  limit: number;
  period: string;
  resetDate: string;
}

export interface CreateSubscriptionRequest {
  userId: string;
  planId: string;
  startDate?: string;
  paymentMethod: string;
  autoRenew?: boolean;
}

export interface UpdateSubscriptionRequest {
  planId?: string;
  status?: 'active' | 'cancelled' | 'paused';
  autoRenew?: boolean;
  endDate?: string;
}

export interface SubscriptionsResponse {
  subscriptions: Subscription[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface SubscriptionAnalytics {
  totalSubscriptions: number;
  activeSubscriptions: number;
  cancelledSubscriptions: number;
  pausedSubscriptions: number;
  totalRevenue: number;
  monthlyRecurringRevenue: number;
  averageRevenuePerUser: number;
  churnRate: number;
  conversionRate: number;
  growthRate: number;
}

export interface RevenueAnalytics {
  period: string;
  revenue: number;
  subscriptions: number;
  averageRevenuePerUser: number;
  growth: number;
}

export interface ChurnAnalytics {
  period: string;
  churnRate: number;
  churnedSubscriptions: number;
  totalSubscriptions: number;
  reasons: {
    reason: string;
    count: number;
    percentage: number;
  }[];
}



