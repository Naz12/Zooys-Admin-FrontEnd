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
  Play, 
  Pause,
  X,
  ArrowUp,
  ArrowDown,
  Eye,
  DollarSign,
  Calendar,
  CreditCard,
  User
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Subscription } from '@/types/subscription';
import { 
  useSubscriptions, 
  useActivateSubscription, 
  useCancelSubscription, 
  usePauseSubscription,
  useResumeSubscription,
  useUpgradeSubscription,
  useDowngradeSubscription,
  useDeleteSubscription 
} from '@/hooks/useSubscriptions';
import { cn } from '@/lib/utils';

export interface SubscriptionTableProps {
  className?: string;
  onSubscriptionClick?: (subscription: Subscription) => void;
  onEditSubscription?: (subscription: Subscription) => void;
}

export function SubscriptionTable({ className, onSubscriptionClick, onEditSubscription }: SubscriptionTableProps) {
  const [selectedSubscriptions, setSelectedSubscriptions] = useState<Subscription[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data: subscriptionsData, isLoading, error, refetch } = useSubscriptions({
    search: searchTerm,
    status: statusFilter,
  });

  // Debug logging
  useEffect(() => {
    console.log('SubscriptionTable: API call result:', { subscriptionsData, isLoading, error });
  }, [subscriptionsData, isLoading, error]);

  const activateSubscription = useActivateSubscription();
  const cancelSubscription = useCancelSubscription();
  const pauseSubscription = usePauseSubscription();
  const resumeSubscription = useResumeSubscription();
  const upgradeSubscription = useUpgradeSubscription();
  const downgradeSubscription = useDowngradeSubscription();
  const deleteSubscription = useDeleteSubscription();

  const handleSubscriptionAction = async (action: string, subscriptionId: string) => {
    try {
      switch (action) {
        case 'activate':
          await activateSubscription.mutateAsync(subscriptionId);
          break;
        case 'cancel':
          await cancelSubscription.mutateAsync(subscriptionId);
          break;
        case 'pause':
          await pauseSubscription.mutateAsync(subscriptionId);
          break;
        case 'resume':
          await resumeSubscription.mutateAsync(subscriptionId);
          break;
        case 'delete':
          await deleteSubscription.mutateAsync(subscriptionId);
          break;
      }
    } catch (error) {
      console.error(`Failed to ${action} subscription:`, error);
    }
  };

  const handleBulkAction = async (action: string, subscriptions: Subscription[]) => {
    try {
      const promises = subscriptions.map(subscription => 
        handleSubscriptionAction(action, subscription.id)
      );
      await Promise.all(promises);
    } catch (error) {
      console.error(`Failed to bulk ${action} subscriptions:`, error);
    }
  };

  const columns: Column<Subscription>[] = [
    {
      key: 'user',
      label: 'User',
      render: (value, subscription) => (
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={subscription.user.avatar} />
            <AvatarFallback>
              {subscription.user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{subscription.user.name}</div>
            <div className="text-sm text-muted-foreground flex items-center space-x-1">
              <User className="h-3 w-3" />
              <span>{subscription.user.email}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'plan',
      label: 'Plan',
      render: (value, subscription) => (
        <div className="flex items-center space-x-2">
          <CreditCard className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-medium">{subscription.plan.name}</div>
            <div className="text-sm text-muted-foreground">
              ${subscription.plan.price}/{subscription.plan.billingCycle}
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
            value === 'cancelled' ? 'destructive' :
            value === 'paused' ? 'secondary' : 'outline'
          }
          className={cn(
            value === 'active' ? 'status-active' :
            value === 'cancelled' ? 'status-suspended' :
            value === 'paused' ? 'status-pending' :
            'status-inactive'
          )}
        >
          {value}
        </Badge>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value, subscription) => (
        <div className="flex items-center space-x-1">
          <DollarSign className="h-3 w-3 text-muted-foreground" />
          <span className="font-medium">${subscription.amount}</span>
          <span className="text-sm text-muted-foreground">
            /{subscription.billingCycle}
          </span>
        </div>
      ),
    },
    {
      key: 'nextBillingDate',
      label: 'Next Billing',
      render: (value) => (
        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
          <Calendar className="h-3 w-3" />
          <span>
            {value ? new Date(value).toLocaleDateString() : 'N/A'}
          </span>
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'Created',
      render: (value) => (
        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
          <Calendar className="h-3 w-3" />
          <span>{new Date(value).toLocaleDateString()}</span>
        </div>
      ),
    },
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'paused', label: 'Paused' },
    { value: 'expired', label: 'Expired' },
  ];

  const bulkActions = [
    {
      label: 'Activate',
      onClick: (subscriptions: Subscription[]) => handleBulkAction('activate', subscriptions),
      variant: 'default' as const,
      icon: <Play className="h-3 w-3" />,
    },
    {
      label: 'Pause',
      onClick: (subscriptions: Subscription[]) => handleBulkAction('pause', subscriptions),
      variant: 'secondary' as const,
      icon: <Pause className="h-3 w-3" />,
    },
    {
      label: 'Cancel',
      onClick: (subscriptions: Subscription[]) => handleBulkAction('cancel', subscriptions),
      variant: 'destructive' as const,
      icon: <X className="h-3 w-3" />,
    },
  ];

  const renderSubscriptionActions = (subscription: Subscription) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onSubscriptionClick?.(subscription)}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEditSubscription?.(subscription)}>
          <Edit className="mr-2 h-4 w-4" />
          Edit Subscription
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        
        {subscription.status === 'active' ? (
          <>
            <DropdownMenuItem onClick={() => handleSubscriptionAction('pause', subscription.id)}>
              <Pause className="mr-2 h-4 w-4" />
              Pause
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleSubscriptionAction('cancel', subscription.id)}>
              <X className="mr-2 h-4 w-4" />
              Cancel
            </DropdownMenuItem>
          </>
        ) : subscription.status === 'paused' ? (
          <DropdownMenuItem onClick={() => handleSubscriptionAction('resume', subscription.id)}>
            <Play className="mr-2 h-4 w-4" />
            Resume
          </DropdownMenuItem>
        ) : subscription.status === 'cancelled' ? (
          <DropdownMenuItem onClick={() => handleSubscriptionAction('activate', subscription.id)}>
            <Play className="mr-2 h-4 w-4" />
            Reactivate
          </DropdownMenuItem>
        ) : null}
        
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          onClick={() => handleSubscriptionAction('delete', subscription.id)}
          className="text-destructive"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete Subscription
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  // Show error state only if there's a real error
  if (error && !subscriptionsData) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="text-destructive mb-4">
          <h3 className="text-lg font-semibold">Failed to load subscriptions</h3>
          <p className="text-sm text-muted-foreground mt-2">
            {error?.response?.data?.message || error?.message || 'An error occurred while loading subscriptions'}
          </p>
        </div>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  // Transform the data to match expected format
  const transformSubscription = (backendSubscription: any): Subscription => ({
    id: backendSubscription.id.toString(),
    userId: backendSubscription.user_id?.toString() || '',
    planId: backendSubscription.plan_id?.toString() || '',
    status: backendSubscription.active ? 'active' : 'inactive',
    startsAt: backendSubscription.starts_at,
    endsAt: backendSubscription.ends_at,
    createdAt: backendSubscription.created_at,
    updatedAt: backendSubscription.updated_at || backendSubscription.created_at,
    user: backendSubscription.user ? {
      id: backendSubscription.user.id?.toString() || '',
      name: backendSubscription.user.name || '',
      email: backendSubscription.user.email || '',
    } : undefined,
    plan: backendSubscription.plan ? {
      id: backendSubscription.plan.id?.toString() || '',
      name: backendSubscription.plan.name || '',
      price: parseFloat(backendSubscription.plan.price || '0'),
    } : undefined,
  });

  const subscriptions = subscriptionsData?.data?.map(transformSubscription) || [];
  const pagination = subscriptionsData ? {
    page: subscriptionsData.current_page,
    limit: subscriptionsData.per_page,
    total: subscriptionsData.total,
    totalPages: subscriptionsData.last_page,
    onPageChange: (page: number) => console.log('Page changed:', page),
    onLimitChange: (limit: number) => console.log('Limit changed:', limit),
  } : undefined;

  return (
    <DataTable
      data={subscriptions}
      columns={columns}
      loading={isLoading}
      searchable
      searchPlaceholder="Search subscriptions by user or plan..."
      selectable
      onSelectionChange={setSelectedSubscriptions}
      onRowClick={onSubscriptionClick}
      onRefresh={refetch}
      onExport={() => console.log('Export subscriptions')}
      filters={[
        {
          key: 'status',
          label: 'Status',
          options: statusOptions,
          value: statusFilter,
          onChange: setStatusFilter,
        },
      ]}
      actions={bulkActions}
      pagination={pagination}
      className={className}
    />
  );
}
