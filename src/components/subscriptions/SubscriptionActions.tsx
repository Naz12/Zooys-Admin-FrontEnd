'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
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
  CreditCard
} from 'lucide-react';
import { Subscription } from '@/types/subscription';
import { 
  useActivateSubscription, 
  useCancelSubscription, 
  usePauseSubscription,
  useResumeSubscription,
  useDeleteSubscription 
} from '@/hooks/useSubscriptions';
import { cn } from '@/lib/utils';

export interface SubscriptionActionsProps {
  subscription: Subscription;
  onEdit?: (subscription: Subscription) => void;
  onView?: (subscription: Subscription) => void;
  className?: string;
}

export function SubscriptionActions({ subscription, onEdit, onView, className }: SubscriptionActionsProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const activateSubscription = useActivateSubscription();
  const cancelSubscription = useCancelSubscription();
  const pauseSubscription = usePauseSubscription();
  const resumeSubscription = useResumeSubscription();
  const deleteSubscription = useDeleteSubscription();

  const handleAction = async (action: string) => {
    setActionLoading(action);
    try {
      switch (action) {
        case 'activate':
          await activateSubscription.mutateAsync(subscription.id);
          break;
        case 'cancel':
          await cancelSubscription.mutateAsync(subscription.id);
          break;
        case 'pause':
          await pauseSubscription.mutateAsync(subscription.id);
          break;
        case 'resume':
          await resumeSubscription.mutateAsync(subscription.id);
          break;
        case 'delete':
          await deleteSubscription.mutateAsync(subscription.id);
          setShowDeleteDialog(false);
          break;
      }
    } catch (error) {
      console.error(`Failed to ${action} subscription:`, error);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'expired':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getAvailableActions = () => {
    switch (subscription.status) {
      case 'active':
        return [
          { action: 'pause', label: 'Pause', icon: <Pause className="mr-2 h-4 w-4" /> },
          { action: 'cancel', label: 'Cancel', icon: <X className="mr-2 h-4 w-4" /> },
        ];
      case 'paused':
        return [
          { action: 'resume', label: 'Resume', icon: <Play className="mr-2 h-4 w-4" /> },
          { action: 'cancel', label: 'Cancel', icon: <X className="mr-2 h-4 w-4" /> },
        ];
      case 'cancelled':
        return [
          { action: 'activate', label: 'Reactivate', icon: <Play className="mr-2 h-4 w-4" /> },
        ];
      default:
        return [
          { action: 'activate', label: 'Activate', icon: <Play className="mr-2 h-4 w-4" /> },
        ];
    }
  };

  return (
    <>
      <div className={cn('flex items-center space-x-2', className)}>
        <Badge 
          variant="outline" 
          className={cn('capitalize', getStatusColor(subscription.status))}
        >
          {subscription.status}
        </Badge>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0"
              disabled={actionLoading !== null}
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            
            <DropdownMenuItem onClick={() => onView?.(subscription)}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => onEdit?.(subscription)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Subscription
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            
            {getAvailableActions().map(({ action, label, icon }) => (
              <DropdownMenuItem 
                key={action}
                onClick={() => handleAction(action)}
                disabled={actionLoading === action}
              >
                {icon}
                {actionLoading === action ? `${label}ing...` : label}
              </DropdownMenuItem>
            ))}
            
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => setShowDeleteDialog(true)}
              className="text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Subscription
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Subscription</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this subscription? This action cannot be undone.
              The user will lose access to the plan features immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleAction('delete')}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={actionLoading === 'delete'}
            >
              {actionLoading === 'delete' ? 'Deleting...' : 'Delete Subscription'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// Subscription stats component
export interface SubscriptionStatsProps {
  subscription: Subscription;
  className?: string;
}

export function SubscriptionStats({ subscription, className }: SubscriptionStatsProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-4', className)}>
      <div className="flex items-center space-x-2">
        <DollarSign className="h-4 w-4 text-muted-foreground" />
        <div>
          <div className="text-sm font-medium">${subscription.amount}</div>
          <div className="text-xs text-muted-foreground">per {subscription.billingCycle}</div>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Calendar className="h-4 w-4 text-muted-foreground" />
        <div>
          <div className="text-sm font-medium">
            {subscription.nextBillingDate 
              ? new Date(subscription.nextBillingDate).toLocaleDateString()
              : 'N/A'
            }
          </div>
          <div className="text-xs text-muted-foreground">Next billing</div>
        </div>
      </div>
    </div>
  );
}

// Quick action buttons for common operations
export interface QuickSubscriptionActionsProps {
  subscription: Subscription;
  onAction: (action: string, subscription: Subscription) => void;
  loading?: boolean;
  className?: string;
}

export function QuickSubscriptionActions({ subscription, onAction, loading, className }: QuickSubscriptionActionsProps) {
  const getQuickActions = () => {
    switch (subscription.status) {
      case 'active':
        return [
          { action: 'pause', label: 'Pause', icon: <Pause className="h-3 w-3" /> },
          { action: 'cancel', label: 'Cancel', icon: <X className="h-3 w-3" /> },
        ];
      case 'paused':
        return [
          { action: 'resume', label: 'Resume', icon: <Play className="h-3 w-3" /> },
        ];
      case 'cancelled':
        return [
          { action: 'activate', label: 'Reactivate', icon: <Play className="h-3 w-3" /> },
        ];
      default:
        return [
          { action: 'activate', label: 'Activate', icon: <Play className="h-3 w-3" /> },
        ];
    }
  };

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {getQuickActions().map(({ action, label, icon }) => (
        <Button
          key={action}
          variant="outline"
          size="sm"
          onClick={() => onAction(action, subscription)}
          disabled={loading}
        >
          {icon}
          <span className="ml-1">{label}</span>
        </Button>
      ))}
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => onAction('edit', subscription)}
        disabled={loading}
      >
        <Edit className="h-3 w-3 mr-1" />
        Edit
      </Button>
    </div>
  );
}



