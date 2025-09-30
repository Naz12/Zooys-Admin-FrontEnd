'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  Activity,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StatCard {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
    period: string;
  };
  icon: React.ReactNode;
  description?: string;
  trend?: {
    value: number;
    type: 'up' | 'down';
    period: string;
  };
}

export interface StatsCardsProps {
  stats?: StatCard[];
  className?: string;
  loading?: boolean;
}

const defaultStats: StatCard[] = [
  {
    title: 'Total Users',
    value: '12,345',
    change: {
      value: 12.5,
      type: 'increase',
      period: 'vs last month',
    },
    icon: <Users className="h-4 w-4" />,
    description: 'Active users',
    trend: {
      value: 8.2,
      type: 'up',
      period: 'this week',
    },
  },
  {
    title: 'Revenue',
    value: '$45,231',
    change: {
      value: 8.2,
      type: 'increase',
      period: 'vs last month',
    },
    icon: <DollarSign className="h-4 w-4" />,
    description: 'Monthly recurring revenue',
    trend: {
      value: 3.1,
      type: 'up',
      period: 'this week',
    },
  },
  {
    title: 'Subscriptions',
    value: '2,350',
    change: {
      value: 5.4,
      type: 'increase',
      period: 'vs last month',
    },
    icon: <CreditCard className="h-4 w-4" />,
    description: 'Active subscriptions',
    trend: {
      value: 2.3,
      type: 'up',
      period: 'this week',
    },
  },
  {
    title: 'Visitors',
    value: '89,234',
    change: {
      value: 2.1,
      type: 'decrease',
      period: 'vs last month',
    },
    icon: <Eye className="h-4 w-4" />,
    description: 'Unique visitors',
    trend: {
      value: 1.2,
      type: 'down',
      period: 'this week',
    },
  },
];

export function StatsCards({ stats = defaultStats, className, loading }: StatsCardsProps) {
  if (loading) {
    return (
      <div className={cn('grid gap-4 md:grid-cols-2 lg:grid-cols-4', className)}>
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index} className="animate-pulse">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 w-24 bg-muted rounded"></div>
              <div className="h-4 w-4 bg-muted rounded"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 w-20 bg-muted rounded mb-2"></div>
              <div className="h-3 w-32 bg-muted rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('grid gap-4 md:grid-cols-2 lg:grid-cols-4', className)}>
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className="text-muted-foreground">
              {stat.icon}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            {stat.description && (
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            )}
            {stat.change && (
              <div className="flex items-center space-x-1 mt-2">
                {stat.change.type === 'increase' ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span
                  className={cn(
                    'text-xs font-medium',
                    stat.change.type === 'increase'
                      ? 'text-green-500'
                      : 'text-red-500'
                  )}
                >
                  {stat.change.value > 0 ? '+' : ''}{stat.change.value}%
                </span>
                <span className="text-xs text-muted-foreground">
                  {stat.change.period}
                </span>
              </div>
            )}
            {stat.trend && (
              <div className="flex items-center space-x-1 mt-1">
                <Badge
                  variant={stat.trend.type === 'up' ? 'default' : 'secondary'}
                  className="text-xs"
                >
                  <Activity className="h-2 w-2 mr-1" />
                  {stat.trend.value > 0 ? '+' : ''}{stat.trend.value}% {stat.trend.period}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Individual stat card component
export interface StatCardProps {
  stat: StatCard;
  className?: string;
  loading?: boolean;
}

export function StatCard({ stat, className, loading }: StatCardProps) {
  if (loading) {
    return (
      <Card className={cn('animate-pulse', className)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="h-4 w-24 bg-muted rounded"></div>
          <div className="h-4 w-4 bg-muted rounded"></div>
        </CardHeader>
        <CardContent>
          <div className="h-8 w-20 bg-muted rounded mb-2"></div>
          <div className="h-3 w-32 bg-muted rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {stat.title}
        </CardTitle>
        <div className="text-muted-foreground">
          {stat.icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{stat.value}</div>
        {stat.description && (
          <p className="text-xs text-muted-foreground mt-1">
            {stat.description}
          </p>
        )}
        {stat.change && (
          <div className="flex items-center space-x-1 mt-2">
            {stat.change.type === 'increase' ? (
              <TrendingUp className="h-3 w-3 text-green-500" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-500" />
            )}
            <span
              className={cn(
                'text-xs font-medium',
                stat.change.type === 'increase'
                  ? 'text-green-500'
                  : 'text-red-500'
              )}
            >
              {stat.change.value > 0 ? '+' : ''}{stat.change.value}%
            </span>
            <span className="text-xs text-muted-foreground">
              {stat.change.period}
            </span>
          </div>
        )}
        {stat.trend && (
          <div className="flex items-center space-x-1 mt-1">
            <Badge
              variant={stat.trend.type === 'up' ? 'default' : 'secondary'}
              className="text-xs"
            >
              <Activity className="h-2 w-2 mr-1" />
              {stat.trend.value > 0 ? '+' : ''}{stat.trend.value}% {stat.trend.period}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
