'use client';

import React, { useState, useEffect } from 'react';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  UserCheck, 
  UserX, 
  UserMinus,
  Eye,
  Mail,
  Calendar,
  DollarSign
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { User } from '@/types/user';
import { useUsers, useActivateUser, useDeactivateUser, useSuspendUser, useDeleteUser } from '@/hooks/useUsers';
import { cn } from '@/lib/utils';

export interface UserTableProps {
  className?: string;
  onUserClick?: (user: User) => void;
  onEditUser?: (user: User) => void;
}

export function UserTable({ className, onUserClick, onEditUser }: UserTableProps) {
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const { data: usersData, isLoading, error, refetch } = useUsers({
    search: searchTerm,
    // Note: status filter removed since API doesn't provide user status
  });

  // Debug logging (can be removed in production)
  useEffect(() => {
    if (usersData?.data) {
      console.log('UserTable: Sample user data:', usersData.data[0]);
    }
  }, [usersData]);

  const activateUser = useActivateUser();
  const deactivateUser = useDeactivateUser();
  const suspendUser = useSuspendUser();
  const deleteUser = useDeleteUser();

  const handleUserAction = async (action: string, userId: string) => {
    try {
      switch (action) {
        case 'activate':
          await activateUser.mutateAsync(userId);
          break;
        case 'deactivate':
          await deactivateUser.mutateAsync(userId);
          break;
        case 'suspend':
          await suspendUser.mutateAsync(userId);
          break;
        case 'delete':
          await deleteUser.mutateAsync(userId);
          break;
      }
      
      // Refresh the data after successful action
      await refetch();
      
    } catch (error: any) {
      console.error(`Failed to ${action} user:`, error);
      
      // Show user-friendly error message
      const errorMessage = error?.response?.data?.message || 
                          error?.message || 
                          `Failed to ${action} user. Please try again.`;
      
      // Show alert as fallback
      alert(`Error: ${errorMessage}`);
    }
  };

  const handleBulkAction = async (action: string, users: User[]) => {
    try {
      const promises = users.map(user => handleUserAction(action, user.id));
      await Promise.all(promises);
    } catch (error) {
      console.error(`Failed to bulk ${action} users:`, error);
    }
  };

  const columns: Column<User>[] = [
    {
      key: 'name',
      label: 'User',
      render: (value, user) => (
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{user.name}</div>
            <div className="text-sm text-muted-foreground flex items-center space-x-1">
              <Mail className="h-3 w-3" />
              <span>{user.email}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <Badge 
          variant={
            value === 'active' ? 'default' :
            value === 'inactive' ? 'secondary' : 'destructive'
          }
          className={cn(
            value === 'active' ? 'status-active' :
            value === 'inactive' ? 'status-inactive' :
            'status-suspended'
          )}
        >
          {value}
        </Badge>
      ),
    },
    {
      key: 'subscriptionCount',
      label: 'Subscriptions',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <span className="font-medium">{value}</span>
          <span className="text-muted-foreground">active</span>
        </div>
      ),
    },
    {
      key: 'totalSpent',
      label: 'Total Spent',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <DollarSign className="h-3 w-3 text-muted-foreground" />
          <span className="font-medium">${value.toFixed(2)}</span>
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'Joined',
      render: (value) => (
        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
          <Calendar className="h-3 w-3" />
          <span>{new Date(value).toLocaleDateString()}</span>
        </div>
      ),
    },
  ];


  const bulkActions = [
    {
      label: 'Activate',
      onClick: (users: User[]) => handleBulkAction('activate', users),
      variant: 'default' as const,
      icon: <UserCheck className="h-3 w-3" />,
    },
    {
      label: 'Deactivate',
      onClick: (users: User[]) => handleBulkAction('deactivate', users),
      variant: 'secondary' as const,
      icon: <UserX className="h-3 w-3" />,
    },
    {
      label: 'Suspend',
      onClick: (users: User[]) => handleBulkAction('suspend', users),
      variant: 'secondary' as const,
      icon: <UserMinus className="h-3 w-3" />,
    },
    {
      label: 'Delete',
      onClick: (users: User[]) => handleBulkAction('delete', users),
      variant: 'destructive' as const,
      icon: <Trash2 className="h-3 w-3" />,
    },
  ];

  const renderUserActions = (user: User) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onUserClick?.(user)}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEditUser?.(user)}>
          <Edit className="mr-2 h-4 w-4" />
          Edit User
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {user.status === 'active' ? (
          <DropdownMenuItem onClick={() => handleUserAction('deactivate', user.id)}>
            <UserX className="mr-2 h-4 w-4" />
            Deactivate
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={() => handleUserAction('activate', user.id)}>
            <UserCheck className="mr-2 h-4 w-4" />
            Activate
          </DropdownMenuItem>
        )}
        {user.status !== 'suspended' && (
          <DropdownMenuItem onClick={() => handleUserAction('suspend', user.id)}>
            <UserMinus className="mr-2 h-4 w-4" />
            Suspend
          </DropdownMenuItem>
        )}
        <DropdownMenuItem 
          onClick={() => handleUserAction('delete', user.id)}
          className="text-destructive"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  // Show error state only if there's a real error
  if (error && !usersData) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="text-destructive mb-4">
          <h3 className="text-lg font-semibold">Failed to load users</h3>
          <p className="text-sm text-muted-foreground mt-2">
            {error?.response?.data?.message || error?.message || 'An error occurred while loading users'}
          </p>
        </div>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  // Transform the data to match expected format
  const transformUser = (backendUser: any): User => ({
    id: backendUser.id.toString(),
    email: backendUser.email,
    name: backendUser.name,
    avatar: backendUser.avatar || undefined,
    status: backendUser.status || 'active', // Use backend status if available, default to active
    emailVerified: !!backendUser.email_verified_at,
    createdAt: backendUser.created_at,
    updatedAt: backendUser.updated_at || backendUser.created_at,
    lastLoginAt: backendUser.last_login_at || undefined,
    subscriptionCount: 0, // Default to 0 since API doesn't provide this
    totalSpent: 0, // Default to 0 since API doesn't provide this
    plan: undefined, // No plan data in basic user list
  });

  const users = usersData?.data?.map(transformUser) || [];
  const pagination = usersData ? {
    page: usersData.current_page,
    limit: usersData.per_page,
    total: usersData.total,
    totalPages: usersData.last_page,
    onPageChange: (page: number) => console.log('Page changed:', page),
    onLimitChange: (limit: number) => console.log('Limit changed:', limit),
  } : undefined;

  return (
    <DataTable
      data={users}
      columns={columns}
      loading={isLoading}
      searchable
      searchPlaceholder="Search users by name or email..."
      selectable
      onSelectionChange={setSelectedUsers}
      onRowClick={onUserClick}
      onRefresh={refetch}
      onExport={() => console.log('Export users')}
      filters={[]}
      actions={bulkActions}
      pagination={pagination}
      className={className}
    />
  );
}
