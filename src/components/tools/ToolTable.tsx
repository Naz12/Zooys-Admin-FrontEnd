'use client';

import React, { useState } from 'react';
import { DataTable, Column } from '@/components/common/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  Calendar,
  Settings
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tool } from '@/types/tool';
import { useTools, useActivateTool, useDeactivateTool, useDeleteTool } from '@/hooks/useTools';
import { cn } from '@/lib/utils';

export interface ToolTableProps {
  className?: string;
  onToolClick?: (tool: Tool) => void;
  onEditTool?: (tool: Tool) => void;
}

export function ToolTable({ className, onToolClick, onEditTool }: ToolTableProps) {
  const [selectedTools, setSelectedTools] = useState<Tool[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data: toolsData, isLoading, refetch } = useTools({
    search: searchTerm,
    status: statusFilter,
  });

  const activateTool = useActivateTool();
  const deactivateTool = useDeactivateTool();
  const deleteTool = useDeleteTool();

  const handleToolAction = async (action: string, toolId: string) => {
    try {
      switch (action) {
        case 'activate':
          await activateTool.mutateAsync(toolId);
          break;
        case 'deactivate':
          await deactivateTool.mutateAsync(toolId);
          break;
        case 'delete':
          await deleteTool.mutateAsync(toolId);
          break;
      }
    } catch (error) {
      console.error(`Failed to ${action} tool:`, error);
    }
  };

  const handleBulkAction = async (action: string, tools: Tool[]) => {
    try {
      const promises = tools.map(tool => handleToolAction(action, tool.id));
      await Promise.all(promises);
    } catch (error) {
      console.error(`Failed to bulk ${action} tools:`, error);
    }
  };

  const columns: Column<Tool>[] = [
    {
      key: 'name',
      label: 'Tool',
      render: (value, tool) => (
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Wrench className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="font-medium">{tool.name}</div>
            <div className="text-sm text-muted-foreground line-clamp-1">
              {tool.description}
            </div>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant="outline" className="text-xs">
                {tool.category}
              </Badge>
              <span className="text-xs text-muted-foreground">v{tool.version}</span>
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
            value === 'inactive' ? 'secondary' : 'outline'
          }
          className={cn(
            value === 'active' ? 'status-active' :
            value === 'inactive' ? 'status-inactive' :
            'status-pending'
          )}
        >
          {value}
        </Badge>
      ),
    },
    {
      key: 'usage',
      label: 'Usage',
      render: (value, tool) => (
        <div className="space-y-1">
          <div className="flex items-center space-x-1">
            <Users className="h-3 w-3 text-muted-foreground" />
            <span className="text-sm font-medium">{tool.usage.totalUsers}</span>
            <span className="text-xs text-muted-foreground">users</span>
          </div>
          <div className="flex items-center space-x-1">
            <Activity className="h-3 w-3 text-muted-foreground" />
            <span className="text-sm font-medium">{tool.usage.totalUsage.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground">uses</span>
          </div>
        </div>
      ),
    },
    {
      key: 'pricing',
      label: 'Pricing',
      render: (value, tool) => (
        <div className="text-sm">
          {tool.pricing.type === 'free' ? (
            <Badge variant="outline" className="text-green-600">
              Free
            </Badge>
          ) : tool.pricing.type === 'freemium' ? (
            <div className="space-y-1">
              <Badge variant="outline" className="text-blue-600">
                Freemium
              </Badge>
              {tool.pricing.price && (
                <div className="text-xs text-muted-foreground">
                  ${tool.pricing.price}/{tool.pricing.billingCycle}
                </div>
              )}
            </div>
          ) : (
            <div className="text-sm">
              <div className="font-medium">${tool.pricing.price}</div>
              <div className="text-xs text-muted-foreground">
                /{tool.pricing.billingCycle}
              </div>
            </div>
          )}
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
    { value: 'inactive', label: 'Inactive' },
    { value: 'maintenance', label: 'Maintenance' },
  ];

  const bulkActions = [
    {
      label: 'Activate',
      onClick: (tools: Tool[]) => handleBulkAction('activate', tools),
      variant: 'default' as const,
      icon: <CheckCircle className="h-3 w-3" />,
    },
    {
      label: 'Deactivate',
      onClick: (tools: Tool[]) => handleBulkAction('deactivate', tools),
      variant: 'secondary' as const,
      icon: <XCircle className="h-3 w-3" />,
    },
    {
      label: 'Delete',
      onClick: (tools: Tool[]) => handleBulkAction('delete', tools),
      variant: 'destructive' as const,
      icon: <Trash2 className="h-3 w-3" />,
    },
  ];

  const renderToolActions = (tool: Tool) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onToolClick?.(tool)}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEditTool?.(tool)}>
          <Edit className="mr-2 h-4 w-4" />
          Edit Tool
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onToolClick?.(tool)}>
          <Settings className="mr-2 h-4 w-4" />
          Configure
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onToolClick?.(tool)}>
          <Activity className="mr-2 h-4 w-4" />
          View Analytics
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {tool.status === 'active' ? (
          <DropdownMenuItem onClick={() => handleToolAction('deactivate', tool.id)}>
            <XCircle className="mr-2 h-4 w-4" />
            Deactivate
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={() => handleToolAction('activate', tool.id)}>
            <CheckCircle className="mr-2 h-4 w-4" />
            Activate
          </DropdownMenuItem>
        )}
        <DropdownMenuItem 
          onClick={() => handleToolAction('delete', tool.id)}
          className="text-destructive"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete Tool
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <DataTable
      data={toolsData?.tools || []}
      columns={columns}
      loading={isLoading}
      searchable
      searchPlaceholder="Search tools by name or description..."
      selectable
      onSelectionChange={setSelectedTools}
      onRowClick={onToolClick}
      onRefresh={refetch}
      onExport={() => console.log('Export tools')}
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
      pagination={toolsData?.pagination ? {
        page: toolsData.pagination.page,
        limit: toolsData.pagination.limit,
        total: toolsData.pagination.total,
        totalPages: toolsData.pagination.totalPages,
        onPageChange: (page) => console.log('Page changed:', page),
        onLimitChange: (limit) => console.log('Limit changed:', limit),
      } : undefined}
      className={className}
    />
  );
}
