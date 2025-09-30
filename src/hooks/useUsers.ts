import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { usersApi } from '@/lib/api';
import { 
  User, 
  UserDetails, 
  CreateUserRequest, 
  UpdateUserRequest, 
  UsersResponse,
  BulkUserAction 
} from '@/types/user';
import toast from 'react-hot-toast';

// Query keys
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (params: any) => [...userKeys.lists(), params] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
  subscriptions: (id: string) => [...userKeys.detail(id), 'subscriptions'] as const,
  usage: (id: string) => [...userKeys.detail(id), 'usage'] as const,
  activity: (id: string) => [...userKeys.detail(id), 'activity'] as const,
};

// Get users list
export const useUsers = (params?: {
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
    queryKey: userKeys.list(params),
    queryFn: () => usersApi.getUsers(apiParams),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get single user
export const useUser = (id: string) => {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => usersApi.getUser(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Get user subscriptions
export const useUserSubscriptions = (id: string) => {
  return useQuery({
    queryKey: userKeys.subscriptions(id),
    queryFn: () => usersApi.getUserSubscriptions(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Get user usage
export const useUserUsage = (id: string) => {
  return useQuery({
    queryKey: userKeys.usage(id),
    queryFn: () => usersApi.getUserUsage(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Get user activity
export const useUserActivity = (id: string) => {
  return useQuery({
    queryKey: userKeys.activity(id),
    queryFn: () => usersApi.getUserActivity(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Create user mutation
export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateUserRequest) => usersApi.createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('User created successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create user';
      toast.error(message);
    },
  });
};

// Update user mutation
export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserRequest }) =>
      usersApi.updateUser(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('User updated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update user';
      toast.error(message);
    },
  });
};

// Delete user mutation
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => usersApi.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('User deleted successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete user';
      toast.error(message);
    },
  });
};

// Activate user mutation
export const useActivateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => usersApi.activateUser(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('User activated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to activate user';
      toast.error(message);
    },
  });
};

// Deactivate user mutation
export const useDeactivateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => usersApi.deactivateUser(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('User deactivated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to deactivate user';
      toast.error(message);
    },
  });
};

// Suspend user mutation
export const useSuspendUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => usersApi.suspendUser(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('User suspended successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to suspend user';
      toast.error(message);
    },
  });
};

// Bulk activate users mutation
export const useBulkActivateUsers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userIds: string[]) => usersApi.bulkActivateUsers(userIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('Users activated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to activate users';
      toast.error(message);
    },
  });
};

// Bulk deactivate users mutation
export const useBulkDeactivateUsers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userIds: string[]) => usersApi.bulkDeactivateUsers(userIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('Users deactivated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to deactivate users';
      toast.error(message);
    },
  });
};

// Bulk delete users mutation
export const useBulkDeleteUsers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userIds: string[]) => usersApi.bulkDeleteUsers(userIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      toast.success('Users deleted successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete users';
      toast.error(message);
    },
  });
};
