'use client';

import React, { useState, useEffect } from 'react';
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
  DollarSign,
  Users,
  Calendar,
  CreditCard
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Plan } from '@/types/plan';
import { usePlans, useActivatePlan, useDeactivatePlan, useDeletePlan } from '@/hooks/usePlans';
import { cn } from '@/lib/utils';

export interface PlanTableProps {
  className?: string;
  onPlanClick?: (plan: Plan) => void;
  onEditPlan?: (plan: Plan) => void;
}

export function PlanTable({ className, onPlanClick, onEditPlan }: PlanTableProps) {
  const [selectedPlans, setSelectedPlans] = useState<Plan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data: plansData, isLoading, error, refetch } = usePlans({
    search: searchTerm,
    status: statusFilter,
  });

  // Debug logging
  useEffect(() => {
    console.log('PlanTable: API call result:', { plansData, isLoading, error });
  }, [plansData, isLoading, error]);

  const activatePlan = useActivatePlan();
  const deactivatePlan = useDeactivatePlan();
  const deletePlan = useDeletePlan();

  const handlePlanAction = async (action: string, planId: string) => {
    try {
      switch (action) {
        case 'activate':
          await activatePlan.mutateAsync(planId);
          break;
        case 'deactivate':
          await deactivatePlan.mutateAsync(planId);
          break;
        case 'delete':
          await deletePlan.mutateAsync(planId);
          break;
      }
    } catch (error) {
      console.error(`Failed to ${action} plan:`, error);
    }
  };

  const handleBulkAction = async (action: string, plans: Plan[]) => {
    try {
      const promises = plans.map(plan => handlePlanAction(action, plan.id));
      await Promise.all(promises);
    } catch (error) {
      console.error(`Failed to bulk ${action} plans:`, error);
    }
  };

  const columns: Column<Plan>[] = [
    {
      key: 'name',
      label: 'Plan',
      render: (value, plan) => (
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <CreditCard className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="font-medium">{plan.name}</div>
            <div className="text-sm text-muted-foreground line-clamp-1">
              {plan.description}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      label: 'Pricing',
      render: (value, plan) => (
        <div className="flex items-center space-x-1">
          <DollarSign className="h-3 w-3 text-muted-foreground" />
          <span className="font-medium">${(plan.price || 0).toFixed(2)}</span>
          <span className="text-sm text-muted-foreground">
            /{plan.billingCycle || 'month'}
          </span>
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
          {value || 'inactive'}
        </Badge>
      ),
    },
    {
      key: 'subscriptionCount',
      label: 'Subscribers',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <Users className="h-3 w-3 text-muted-foreground" />
          <span className="font-medium">{value || 0}</span>
        </div>
      ),
    },
    {
      key: 'revenue',
      label: 'Revenue',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <DollarSign className="h-3 w-3 text-muted-foreground" />
          <span className="font-medium">${(value || 0).toFixed(2)}</span>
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
    { value: 'draft', label: 'Draft' },
  ];

  const bulkActions = [
    {
      label: 'Activate',
      onClick: (plans: Plan[]) => handleBulkAction('activate', plans),
      variant: 'default' as const,
      icon: <CheckCircle className="h-3 w-3" />,
    },
    {
      label: 'Deactivate',
      onClick: (plans: Plan[]) => handleBulkAction('deactivate', plans),
      variant: 'secondary' as const,
      icon: <XCircle className="h-3 w-3" />,
    },
    {
      label: 'Delete',
      onClick: (plans: Plan[]) => handleBulkAction('delete', plans),
      variant: 'destructive' as const,
      icon: <Trash2 className="h-3 w-3" />,
    },
  ];

  const renderPlanActions = (plan: Plan) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onPlanClick?.(plan)}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEditPlan?.(plan)}>
          <Edit className="mr-2 h-4 w-4" />
          Edit Plan
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {plan.status === 'active' ? (
          <DropdownMenuItem onClick={() => handlePlanAction('deactivate', plan.id)}>
            <XCircle className="mr-2 h-4 w-4" />
            Deactivate
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem onClick={() => handlePlanAction('activate', plan.id)}>
            <CheckCircle className="mr-2 h-4 w-4" />
            Activate
          </DropdownMenuItem>
        )}
        <DropdownMenuItem 
          onClick={() => handlePlanAction('delete', plan.id)}
          className="text-destructive"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete Plan
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  // Show error state only if there's a real error
  if (error && !plansData) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="text-destructive mb-4">
          <h3 className="text-lg font-semibold">Failed to load plans</h3>
          <p className="text-sm text-muted-foreground mt-2">
            {error?.response?.data?.message || error?.message || 'An error occurred while loading plans'}
          </p>
        </div>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  // Transform the data to match expected format
  const transformPlan = (backendPlan: any): Plan => ({
    id: backendPlan.id.toString(),
    name: backendPlan.name,
    description: backendPlan.description || '',
    price: parseFloat(backendPlan.price || '0'),
    currency: backendPlan.currency || 'USD',
    billingCycle: (backendPlan.billing_cycle || 'monthly') as 'monthly' | 'yearly' | 'lifetime',
    status: backendPlan.is_active ? 'active' : 'inactive',
    features: backendPlan.features || [],
    limits: backendPlan.limits || {},
    createdAt: backendPlan.created_at,
    updatedAt: backendPlan.updated_at || backendPlan.created_at,
    // Add default values for fields that might not be in the API response
    subscriptionCount: backendPlan.subscription_count || 0,
    revenue: parseFloat(backendPlan.revenue || '0'),
  });

  const plans = plansData?.data?.map(transformPlan) || [];
  const pagination = plansData ? {
    page: plansData.current_page,
    limit: plansData.per_page,
    total: plansData.total,
    totalPages: plansData.last_page,
    onPageChange: (page: number) => console.log('Page changed:', page),
    onLimitChange: (limit: number) => console.log('Limit changed:', limit),
  } : undefined;

  return (
    <DataTable
      data={plans}
      columns={columns}
      loading={isLoading}
      searchable
      searchPlaceholder="Search plans by name or description..."
      selectable
      onSelectionChange={setSelectedPlans}
      onRowClick={onPlanClick}
      onRefresh={refetch}
      onExport={() => console.log('Export plans')}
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
