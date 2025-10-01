export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly' | 'lifetime';
  status: 'active' | 'inactive' | 'draft';
  features: PlanFeature[];
  limits: PlanLimits;
  createdAt: string;
  updatedAt: string;
  subscriptionCount: number;
  revenue: number;
}

export interface PlanFeature {
  id: string;
  name: string;
  description: string;
  included: boolean;
  limit?: number;
  unit?: string;
}

export interface PlanLimits {
  maxUsers?: number;
  maxStorage?: number;
  maxApiCalls?: number;
  maxProjects?: number;
  maxTeamMembers?: number;
  customDomain?: boolean;
  prioritySupport?: boolean;
  whiteLabel?: boolean;
}

export interface CreatePlanRequest {
  name: string;
  description: string;
  price: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly' | 'lifetime';
  features: Omit<PlanFeature, 'id'>[];
  limits: PlanLimits;
}

export interface UpdatePlanRequest {
  name?: string;
  description?: string;
  price?: number;
  currency?: string;
  billingCycle?: 'monthly' | 'yearly' | 'lifetime';
  status?: 'active' | 'inactive' | 'draft';
  features?: Omit<PlanFeature, 'id'>[];
  limits?: PlanLimits;
}

export interface PlansResponse {
  plans: Plan[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PlanAnalytics {
  planId: string;
  planName: string;
  totalSubscriptions: number;
  activeSubscriptions: number;
  cancelledSubscriptions: number;
  totalRevenue: number;
  monthlyRevenue: number;
  conversionRate: number;
  churnRate: number;
  averageLifetime: number;
}



