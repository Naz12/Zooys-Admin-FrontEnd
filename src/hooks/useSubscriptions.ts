import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { subscriptionsApi } from '@/lib/api';
import { 
  Subscription, 
  SubscriptionDetails, 
  SubscriptionAnalytics,
  RevenueAnalytics,
  ChurnAnalytics,
  CreateSubscriptionRequest, 
  UpdateSubscriptionRequest, 
  SubscriptionsResponse 
} from '@/types/subscription';
import toast from 'react-hot-toast';

// Query keys
export const subscriptionKeys = {
  all: ['subscriptions'] as const,
  lists: () => [...subscriptionKeys.all, 'list'] as const,
  list: (params: any) => [...subscriptionKeys.lists(), params] as const,
  details: () => [...subscriptionKeys.all, 'detail'] as const,
  detail: (id: string) => [...subscriptionKeys.details(), id] as const,
  analytics: () => [...subscriptionKeys.all, 'analytics'] as const,
  revenue: () => [...subscriptionKeys.analytics(), 'revenue'] as const,
  churn: () => [...subscriptionKeys.analytics(), 'churn'] as const,
  conversion: () => [...subscriptionKeys.analytics(), 'conversion'] as const,
};

// Get subscriptions list
export const useSubscriptions = (params?: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) => {
  // Filter out 'all' status to avoid sending it to the API
  const apiParams = params ? {
    ...params,
    status: params.status === 'all' ? undefined : params.status
  } : undefined;

  return useQuery({
    queryKey: subscriptionKeys.list(params),
    queryFn: () => subscriptionsApi.getSubscriptions(apiParams),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get single subscription
export const useSubscription = (id: string) => {
  return useQuery({
    queryKey: subscriptionKeys.detail(id),
    queryFn: () => subscriptionsApi.getSubscription(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Get subscription analytics
export const useSubscriptionAnalytics = () => {
  return useQuery({
    queryKey: subscriptionKeys.analytics(),
    queryFn: () => subscriptionsApi.getSubscriptionAnalytics(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Get revenue analytics
export const useRevenueAnalytics = () => {
  return useQuery({
    queryKey: subscriptionKeys.revenue(),
    queryFn: () => subscriptionsApi.getRevenueAnalytics(),
    staleTime: 2 * 60 * 1000,
  });
};

// Get churn analytics
export const useChurnAnalytics = () => {
  return useQuery({
    queryKey: subscriptionKeys.churn(),
    queryFn: () => subscriptionsApi.getChurnAnalytics(),
    staleTime: 2 * 60 * 1000,
  });
};

// Get conversion analytics
export const useConversionAnalytics = () => {
  return useQuery({
    queryKey: subscriptionKeys.conversion(),
    queryFn: () => subscriptionsApi.getConversionAnalytics(),
    staleTime: 2 * 60 * 1000,
  });
};

// Create subscription mutation
export const useCreateSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSubscriptionRequest) => subscriptionsApi.createSubscription(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription created successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create subscription';
      toast.error(message);
    },
  });
};

// Update subscription mutation
export const useUpdateSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSubscriptionRequest }) =>
      subscriptionsApi.updateSubscription(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription updated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update subscription';
      toast.error(message);
    },
  });
};

// Delete subscription mutation
export const useDeleteSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subscriptionsApi.deleteSubscription(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription deleted successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete subscription';
      toast.error(message);
    },
  });
};

// Activate subscription mutation
export const useActivateSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subscriptionsApi.activateSubscription(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription activated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to activate subscription';
      toast.error(message);
    },
  });
};

// Cancel subscription mutation
export const useCancelSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subscriptionsApi.cancelSubscription(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription cancelled successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to cancel subscription';
      toast.error(message);
    },
  });
};

// Pause subscription mutation
export const usePauseSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subscriptionsApi.pauseSubscription(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription paused successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to pause subscription';
      toast.error(message);
    },
  });
};

// Resume subscription mutation
export const useResumeSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subscriptionsApi.resumeSubscription(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription resumed successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to resume subscription';
      toast.error(message);
    },
  });
};

// Upgrade subscription mutation
export const useUpgradeSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, planId }: { id: string; planId: string }) =>
      subscriptionsApi.upgradeSubscription(id, planId),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription upgraded successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to upgrade subscription';
      toast.error(message);
    },
  });
};

// Downgrade subscription mutation
export const useDowngradeSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, planId }: { id: string; planId: string }) =>
      subscriptionsApi.downgradeSubscription(id, planId),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.analytics() });
      toast.success('Subscription downgraded successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to downgrade subscription';
      toast.error(message);
    },
  });
};
