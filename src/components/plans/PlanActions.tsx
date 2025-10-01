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
  CheckCircle, 
  XCircle,
  Eye,
  DollarSign,
  Users,
  BarChart3
} from 'lucide-react';
import { Plan } from '@/types/plan';
import { useActivatePlan, useDeactivatePlan, useDeletePlan } from '@/hooks/usePlans';
import { cn } from '@/lib/utils';

export interface PlanActionsProps {
  plan: Plan;
  onEdit?: (plan: Plan) => void;
  onView?: (plan: Plan) => void;
  className?: string;
}

export function PlanActions({ plan, onEdit, onView, className }: PlanActionsProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const activatePlan = useActivatePlan();
  const deactivatePlan = useDeactivatePlan();
  const deletePlan = useDeletePlan();

  const handleAction = async (action: string) => {
    setActionLoading(action);
    try {
      switch (action) {
        case 'activate':
          await activatePlan.mutateAsync(plan.id);
          break;
        case 'deactivate':
          await deactivatePlan.mutateAsync(plan.id);
          break;
        case 'delete':
          await deletePlan.mutateAsync(plan.id);
          setShowDeleteDialog(false);
          break;
      }
    } catch (error) {
      console.error(`Failed to ${action} plan:`, error);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <>
      <div className={cn('flex items-center space-x-2', className)}>
        <Badge 
          variant="outline" 
          className={cn('capitalize', getStatusColor(plan.status))}
        >
          {plan.status}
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
            
            <DropdownMenuItem onClick={() => onView?.(plan)}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => onEdit?.(plan)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Plan
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => onView?.(plan)}>
              <BarChart3 className="mr-2 h-4 w-4" />
              View Analytics
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            
            {plan.status === 'active' ? (
              <DropdownMenuItem 
                onClick={() => handleAction('deactivate')}
                disabled={actionLoading === 'deactivate'}
              >
                <XCircle className="mr-2 h-4 w-4" />
                {actionLoading === 'deactivate' ? 'Deactivating...' : 'Deactivate'}
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem 
                onClick={() => handleAction('activate')}
                disabled={actionLoading === 'activate'}
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                {actionLoading === 'activate' ? 'Activating...' : 'Activate'}
              </DropdownMenuItem>
            )}
            
            <DropdownMenuItem 
              onClick={() => setShowDeleteDialog(true)}
              className="text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Plan
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Plan</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the plan <strong>{plan.name}</strong>? This action cannot be undone.
              All existing subscriptions to this plan will be affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleAction('delete')}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={actionLoading === 'delete'}
            >
              {actionLoading === 'delete' ? 'Deleting...' : 'Delete Plan'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// Plan stats component
export interface PlanStatsProps {
  plan: Plan;
  className?: string;
}

export function PlanStats({ plan, className }: PlanStatsProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-4', className)}>
      <div className="flex items-center space-x-2">
        <Users className="h-4 w-4 text-muted-foreground" />
        <div>
          <div className="text-sm font-medium">{plan.subscriptionCount}</div>
          <div className="text-xs text-muted-foreground">Subscribers</div>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <DollarSign className="h-4 w-4 text-muted-foreground" />
        <div>
          <div className="text-sm font-medium">${plan.revenue.toFixed(2)}</div>
          <div className="text-xs text-muted-foreground">Revenue</div>
        </div>
      </div>
    </div>
  );
}

// Quick action buttons for common operations
export interface QuickPlanActionsProps {
  plan: Plan;
  onAction: (action: string, plan: Plan) => void;
  loading?: boolean;
  className?: string;
}

export function QuickPlanActions({ plan, onAction, loading, className }: QuickPlanActionsProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {plan.status === 'active' ? (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAction('deactivate', plan)}
          disabled={loading}
        >
          <XCircle className="h-3 w-3 mr-1" />
          Deactivate
        </Button>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAction('activate', plan)}
          disabled={loading}
        >
          <CheckCircle className="h-3 w-3 mr-1" />
          Activate
        </Button>
      )}
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => onAction('edit', plan)}
        disabled={loading}
      >
        <Edit className="h-3 w-3 mr-1" />
        Edit
      </Button>
    </div>
  );
}



