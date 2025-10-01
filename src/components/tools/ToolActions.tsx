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
  Wrench,
  Users,
  Activity,
  Settings,
  BarChart3
} from 'lucide-react';
import { Tool } from '@/types/tool';
import { useActivateTool, useDeactivateTool, useDeleteTool } from '@/hooks/useTools';
import { cn } from '@/lib/utils';

export interface ToolActionsProps {
  tool: Tool;
  onEdit?: (tool: Tool) => void;
  onView?: (tool: Tool) => void;
  className?: string;
}

export function ToolActions({ tool, onEdit, onView, className }: ToolActionsProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const activateTool = useActivateTool();
  const deactivateTool = useDeactivateTool();
  const deleteTool = useDeleteTool();

  const handleAction = async (action: string) => {
    setActionLoading(action);
    try {
      switch (action) {
        case 'activate':
          await activateTool.mutateAsync(tool.id);
          break;
        case 'deactivate':
          await deactivateTool.mutateAsync(tool.id);
          break;
        case 'delete':
          await deleteTool.mutateAsync(tool.id);
          setShowDeleteDialog(false);
          break;
      }
    } catch (error) {
      console.error(`Failed to ${action} tool:`, error);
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
      case 'maintenance':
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
          className={cn('capitalize', getStatusColor(tool.status))}
        >
          {tool.status}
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
            
            <DropdownMenuItem onClick={() => onView?.(tool)}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => onEdit?.(tool)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Tool
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => onView?.(tool)}>
              <Settings className="mr-2 h-4 w-4" />
              Configure
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => onView?.(tool)}>
              <BarChart3 className="mr-2 h-4 w-4" />
              View Analytics
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            
            {tool.status === 'active' ? (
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
              Delete Tool
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Tool</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the tool <strong>{tool.name}</strong>? This action cannot be undone.
              All usage data and analytics for this tool will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleAction('delete')}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={actionLoading === 'delete'}
            >
              {actionLoading === 'delete' ? 'Deleting...' : 'Delete Tool'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// Tool stats component
export interface ToolStatsProps {
  tool: Tool;
  className?: string;
}

export function ToolStats({ tool, className }: ToolStatsProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-4', className)}>
      <div className="flex items-center space-x-2">
        <Users className="h-4 w-4 text-muted-foreground" />
        <div>
          <div className="text-sm font-medium">{tool.usage.totalUsers}</div>
          <div className="text-xs text-muted-foreground">Total Users</div>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Activity className="h-4 w-4 text-muted-foreground" />
        <div>
          <div className="text-sm font-medium">{tool.usage.totalUsage.toLocaleString()}</div>
          <div className="text-xs text-muted-foreground">Total Usage</div>
        </div>
      </div>
    </div>
  );
}

// Quick action buttons for common operations
export interface QuickToolActionsProps {
  tool: Tool;
  onAction: (action: string, tool: Tool) => void;
  loading?: boolean;
  className?: string;
}

export function QuickToolActions({ tool, onAction, loading, className }: QuickToolActionsProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {tool.status === 'active' ? (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAction('deactivate', tool)}
          disabled={loading}
        >
          <XCircle className="h-3 w-3 mr-1" />
          Deactivate
        </Button>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onAction('activate', tool)}
          disabled={loading}
        >
          <CheckCircle className="h-3 w-3 mr-1" />
          Activate
        </Button>
      )}
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => onAction('edit', tool)}
        disabled={loading}
      >
        <Edit className="h-3 w-3 mr-1" />
        Edit
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => onAction('configure', tool)}
        disabled={loading}
      >
        <Settings className="h-3 w-3 mr-1" />
        Configure
      </Button>
    </div>
  );
}



