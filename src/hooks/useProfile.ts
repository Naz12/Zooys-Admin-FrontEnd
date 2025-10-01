import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/lib/api';

interface Profile {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  phone?: string;
  website?: string;
  created_at: string;
  updated_at: string;
  last_login_at?: string;
}

interface UpdateProfileData {
  name: string;
  email: string;
  bio?: string;
  location?: string;
  phone?: string;
  website?: string;
}

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async (): Promise<Profile> => {
      // TODO: Replace with actual API call
      // const response = await authApi.getProfile();
      // return response.data;
      
      // Mock data for now
      return {
        id: 1,
        name: 'Admin User',
        email: 'admin@example.com',
        avatar: undefined,
        bio: 'System Administrator',
        location: 'New York, NY',
        phone: '+1 (555) 123-4567',
        website: 'https://example.com',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-12-01T00:00:00Z',
        last_login_at: '2024-12-01T10:30:00Z',
      };
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateProfileData): Promise<Profile> => {
      // TODO: Replace with actual API call
      // const response = await authApi.updateProfile(data);
      // return response.data;
      
      // Mock update for now
      console.log('Updating profile:', data);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        id: 1,
        name: data.name,
        email: data.email,
        avatar: undefined,
        bio: data.bio,
        location: data.location,
        phone: data.phone,
        website: data.website,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: new Date().toISOString(),
        last_login_at: '2024-12-01T10:30:00Z',
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

export function useUploadAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File): Promise<string> => {
      // TODO: Replace with actual API call
      // const formData = new FormData();
      // formData.append('avatar', file);
      // const response = await authApi.uploadAvatar(formData);
      // return response.data.avatar_url;
      
      // Mock upload for now
      console.log('Uploading avatar:', file);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      return URL.createObjectURL(file);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

