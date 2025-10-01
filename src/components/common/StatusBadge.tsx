'use client';

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface StatusBadgeProps {
  status: string;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge({
  status,
  variant,
  className,
  showIcon = false,
  size = 'md',
}: StatusBadgeProps) {
  const getStatusConfig = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return {
          label: 'Active',
          className: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
          icon: '●',
        };
      case 'inactive':
        return {
          label: 'Inactive',
          className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400',
          icon: '○',
        };
      case 'pending':
        return {
          label: 'Pending',
          className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
          icon: '⏳',
        };
      case 'suspended':
        return {
          label: 'Suspended',
          className: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
          icon: '⚠',
        };
      case 'cancelled':
        return {
          label: 'Cancelled',
          className: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
          icon: '✕',
        };
      case 'completed':
        return {
          label: 'Completed',
          className: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
          icon: '✓',
        };
      case 'failed':
        return {
          label: 'Failed',
          className: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
          icon: '✕',
        };
      case 'processing':
        return {
          label: 'Processing',
          className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
          icon: '⏳',
        };
      case 'draft':
        return {
          label: 'Draft',
          className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400',
          icon: '📝',
        };
      case 'published':
        return {
          label: 'Published',
          className: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
          icon: '📢',
        };
      case 'archived':
        return {
          label: 'Archived',
          className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400',
          icon: '📦',
        };
      default:
        return {
          label: status,
          className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400',
          icon: '●',
        };
    }
  };

  const config = getStatusConfig(status);
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-base px-3 py-1',
  };

  return (
    <Badge
      variant={variant || 'outline'}
      className={cn(
        'capitalize',
        config.className,
        sizeClasses[size],
        className
      )}
    >
      {showIcon && (
        <span className="mr-1">{config.icon}</span>
      )}
      {config.label}
    </Badge>
  );
}

// User status badge
export interface UserStatusBadgeProps {
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function UserStatusBadge({
  status,
  className,
  showIcon = true,
  size = 'md',
}: UserStatusBadgeProps) {
  return (
    <StatusBadge
      status={status}
      className={className}
      showIcon={showIcon}
      size={size}
    />
  );
}

// Subscription status badge
export interface SubscriptionStatusBadgeProps {
  status: 'active' | 'cancelled' | 'paused' | 'expired' | 'pending';
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function SubscriptionStatusBadge({
  status,
  className,
  showIcon = true,
  size = 'md',
}: SubscriptionStatusBadgeProps) {
  return (
    <StatusBadge
      status={status}
      className={className}
      showIcon={showIcon}
      size={size}
    />
  );
}

// Plan status badge
export interface PlanStatusBadgeProps {
  status: 'active' | 'inactive' | 'draft' | 'archived';
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function PlanStatusBadge({
  status,
  className,
  showIcon = true,
  size = 'md',
}: PlanStatusBadgeProps) {
  return (
    <StatusBadge
      status={status}
      className={className}
      showIcon={showIcon}
      size={size}
    />
  );
}

// Tool status badge
export interface ToolStatusBadgeProps {
  status: 'active' | 'inactive' | 'maintenance' | 'deprecated';
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ToolStatusBadge({
  status,
  className,
  showIcon = true,
  size = 'md',
}: ToolStatusBadgeProps) {
  return (
    <StatusBadge
      status={status}
      className={className}
      showIcon={showIcon}
      size={size}
    />
  );
}

// Payment status badge
export interface PaymentStatusBadgeProps {
  status: 'paid' | 'pending' | 'failed' | 'refunded' | 'cancelled';
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function PaymentStatusBadge({
  status,
  className,
  showIcon = true,
  size = 'md',
}: PaymentStatusBadgeProps) {
  return (
    <StatusBadge
      status={status}
      className={className}
      showIcon={showIcon}
      size={size}
    />
  );
}



