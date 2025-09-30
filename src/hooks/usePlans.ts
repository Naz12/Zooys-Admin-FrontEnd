import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { plansApi } from '@/lib/api';
import { 
  Plan, 
  PlanAnalytics, 
  CreatePlanRequest, 
  UpdatePlanRequest, 
  PlansResponse 
} from '@/types/plan';
import toast from 'react-hot-toast';

// Query keys
export const planKeys = {
  all: ['plans'] as const,
  lists: () => [...planKeys.all, 'list'] as const,
  list: (params: any) => [...planKeys.lists(), params] as const,
  details: () => [...planKeys.all, 'detail'] as const,
  detail: (id: string) => [...planKeys.details(), id] as const,
  subscriptions: (id: string) => [...planKeys.detail(id), 'subscriptions'] as const,
  analytics: (id: string) => [...planKeys.detail(id), 'analytics'] as const,
};

// Get plans list
export const usePlans = (params?: {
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
    queryKey: planKeys.list(params),
    queryFn: () => plansApi.getPlans(apiParams),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get single plan
export const usePlan = (id: string) => {
  return useQuery({
    queryKey: planKeys.detail(id),
    queryFn: () => plansApi.getPlan(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Get plan subscriptions
export const usePlanSubscriptions = (id: string) => {
  return useQuery({
    queryKey: planKeys.subscriptions(id),
    queryFn: () => plansApi.getPlanSubscriptions(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Get plan analytics
export const usePlanAnalytics = (id: string) => {
  return useQuery({
    queryKey: planKeys.analytics(id),
    queryFn: () => plansApi.getPlanAnalytics(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Create plan mutation
export const useCreatePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePlanRequest) => plansApi.createPlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: planKeys.lists() });
      toast.success('Plan created successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create plan';
      toast.error(message);
    },
  });
};

// Update plan mutation
export const useUpdatePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePlanRequest }) =>
      plansApi.updatePlan(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: planKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: planKeys.lists() });
      toast.success('Plan updated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update plan';
      toast.error(message);
    },
  });
};

// Delete plan mutation
export const useDeletePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => plansApi.deletePlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: planKeys.lists() });
      toast.success('Plan deleted successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete plan';
      toast.error(message);
    },
  });
};

// Activate plan mutation
export const useActivatePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => plansApi.activatePlan(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: planKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: planKeys.lists() });
      toast.success('Plan activated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to activate plan';
      toast.error(message);
    },
  });
};

// Deactivate plan mutation
export const useDeactivatePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => plansApi.deactivatePlan(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: planKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: planKeys.lists() });
      toast.success('Plan deactivated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to deactivate plan';
      toast.error(message);
    },
  });
};
