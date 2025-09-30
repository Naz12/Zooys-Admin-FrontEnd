import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toolsApi } from '@/lib/api';
import { 
  Tool, 
  ToolDetails, 
  ToolAnalytics,
  CreateToolRequest, 
  UpdateToolRequest, 
  ToolsResponse 
} from '@/types/tool';
import toast from 'react-hot-toast';

// Query keys
export const toolKeys = {
  all: ['tools'] as const,
  lists: () => [...toolKeys.all, 'list'] as const,
  list: (params: any) => [...toolKeys.lists(), params] as const,
  details: () => [...toolKeys.all, 'detail'] as const,
  detail: (id: string) => [...toolKeys.details(), id] as const,
  usage: (id: string) => [...toolKeys.detail(id), 'usage'] as const,
  analytics: (id: string) => [...toolKeys.detail(id), 'analytics'] as const,
  users: (id: string) => [...toolKeys.detail(id), 'users'] as const,
};

// Get tools list
export const useTools = (params?: {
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
    queryKey: toolKeys.list(params),
    queryFn: () => toolsApi.getTools(apiParams),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get single tool
export const useTool = (id: string) => {
  return useQuery({
    queryKey: toolKeys.detail(id),
    queryFn: () => toolsApi.getTool(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Get tool usage
export const useToolUsage = (id: string) => {
  return useQuery({
    queryKey: toolKeys.usage(id),
    queryFn: () => toolsApi.getToolUsage(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Get tool analytics
export const useToolAnalytics = (id: string) => {
  return useQuery({
    queryKey: toolKeys.analytics(id),
    queryFn: () => toolsApi.getToolAnalytics(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
  });
};

// Get tool users
export const useToolUsers = (id: string) => {
  return useQuery({
    queryKey: toolKeys.users(id),
    queryFn: () => toolsApi.getToolUsers(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Create tool mutation
export const useCreateTool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateToolRequest) => toolsApi.createTool(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: toolKeys.lists() });
      toast.success('Tool created successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create tool';
      toast.error(message);
    },
  });
};

// Update tool mutation
export const useUpdateTool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateToolRequest }) =>
      toolsApi.updateTool(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: toolKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: toolKeys.lists() });
      toast.success('Tool updated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update tool';
      toast.error(message);
    },
  });
};

// Delete tool mutation
export const useDeleteTool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => toolsApi.deleteTool(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: toolKeys.lists() });
      toast.success('Tool deleted successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete tool';
      toast.error(message);
    },
  });
};

// Activate tool mutation
export const useActivateTool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => toolsApi.activateTool(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: toolKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: toolKeys.lists() });
      toast.success('Tool activated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to activate tool';
      toast.error(message);
    },
  });
};

// Deactivate tool mutation
export const useDeactivateTool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => toolsApi.deactivateTool(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: toolKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: toolKeys.lists() });
      toast.success('Tool deactivated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to deactivate tool';
      toast.error(message);
    },
  });
};
