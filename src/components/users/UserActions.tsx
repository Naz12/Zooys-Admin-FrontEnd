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
  UserCheck, 
  UserX, 
  UserMinus,
  Eye,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Activity
} from 'lucide-react';
import { User } from '@/types/user';
import { useActivateUser, useDeactivateUser, useSuspendUser, useDeleteUser } from '@/hooks/useUsers';
import { cn } from '@/lib/utils';

export interface UserActionsProps {
  user: User;
  onEdit?: (user: User) => void;
  onView?: (user: User) => void;
  className?: string;
}

export function UserActions({ user, onEdit, onView, className }: UserActionsProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const activateUser = useActivateUser();
  const deactivateUser = useDeactivateUser();
  const suspendUser = useSuspendUser();
  const deleteUser = useDeleteUser();

  const handleAction = async (action: string) => {
    setActionLoading(action);
    try {
      switch (action) {
        case 'activate':
          await activateUser.mutateAsync(user.id);
          break;
        case 'deactivate':
          await deactivateUser.mutateAsync(user.id);
          break;
        case 'suspend':
          await suspendUser.mutateAsync(user.id);
          break;
        case 'delete':
          await deleteUser.mutateAsync(user.id);
          setShowDeleteDialog(false);
          break;
      }
    } catch (error) {
      console.error(`Failed to ${action} user:`, error);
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
      case 'suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
    }
  };

  return (
    <>
      <div className={cn('flex items-center space-x-2', className)}>
        <Badge 
          variant="outline" 
          className={cn('capitalize', getStatusColor(user.status))}
        >
          {user.status}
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
            
            <DropdownMenuItem onClick={() => onView?.(user)}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => onEdit?.(user)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit User
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            
            {user.status === 'active' ? (
              <DropdownMenuItem 
                onClick={() => handleAction('deactivate')}
                disabled={actionLoading === 'deactivate'}
              >
                <UserX className="mr-2 h-4 w-4" />
                {actionLoading === 'deactivate' ? 'Deactivating...' : 'Deactivate'}
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem 
                onClick={() => handleAction('activate')}
                disabled={actionLoading === 'activate'}
              >
                <UserCheck className="mr-2 h-4 w-4" />
                {actionLoading === 'activate' ? 'Activating...' : 'Activate'}
              </DropdownMenuItem>
            )}
            
            {user.status !== 'suspended' && (
              <DropdownMenuItem 
                onClick={() => handleAction('suspend')}
                disabled={actionLoading === 'suspend'}
              >
                <UserMinus className="mr-2 h-4 w-4" />
                {actionLoading === 'suspend' ? 'Suspending...' : 'Suspend'}
              </DropdownMenuItem>
            )}
            
            <DropdownMenuItem 
              onClick={() => setShowDeleteDialog(true)}
              className="text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete User
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete User</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <strong>{user.name}</strong>? This action cannot be undone.
              All user data, including subscriptions and usage history, will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleAction('delete')}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={actionLoading === 'delete'}
            >
              {actionLoading === 'delete' ? 'Deleting...' : 'Delete User'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// Quick action buttons for common operations
export interface QuickUserActionsProps {
  user: User;
  onAction: (action: string, user: User) => void;
  loading?: boolean;
  className?: string;
}

export function QuickUserActions({ user, onAction, loading, className }: QuickUserActionsProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {user.status === 'active' ? (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAction('deactivate', user)}
          disabled={loading}
        >
          <UserX className="h-3 w-3 mr-1" />
          Deactivate
        </Button>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAction('activate', user)}
          disabled={loading}
        >
          <UserCheck className="h-3 w-3 mr-1" />
          Activate
        </Button>
      )}
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => onAction('edit', user)}
        disabled={loading}
      >
        <Edit className="h-3 w-3 mr-1" />
        Edit
      </Button>
    </div>
  );
}



