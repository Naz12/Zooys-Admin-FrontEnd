export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  subscriptionCount: number;
  totalSpent: number;
  plan?: {
    id: string;
    name: string;
    price: number;
  };
}

export interface UserDetails extends User {
  subscriptions: Subscription[];
  usage: UserUsage[];
  activity: UserActivity[];
  profile: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address?: string;
    city?: string;
    country?: string;
    timezone?: string;
  };
}

export interface UserUsage {
  id: string;
  toolId: string;
  toolName: string;
  usageCount: number;
  lastUsed: string;
  period: string;
}

export interface UserActivity {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
  status?: 'active' | 'inactive' | 'pending';
  profile?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
  };
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  status?: 'active' | 'inactive' | 'suspended';
  profile?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address?: string;
    city?: string;
    country?: string;
    timezone?: string;
  };
}

export interface UsersResponse {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface BulkUserAction {
  userIds: string[];
  action: 'activate' | 'deactivate' | 'delete';
}



