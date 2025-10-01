'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { TrendingUp, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RevenueData {
  month: string;
  revenue: number;
  subscriptions: number;
  growth?: number;
}

export interface RevenueChartProps {
  data?: RevenueData[];
  className?: string;
  loading?: boolean;
  type?: 'line' | 'area';
  showSubscriptions?: boolean;
}

const defaultData: RevenueData[] = [
  { month: 'Jan', revenue: 40000, subscriptions: 1200, growth: 5.2 },
  { month: 'Feb', revenue: 42000, subscriptions: 1250, growth: 5.0 },
  { month: 'Mar', revenue: 45000, subscriptions: 1300, growth: 7.1 },
  { month: 'Apr', revenue: 48000, subscriptions: 1350, growth: 6.7 },
  { month: 'May', revenue: 52000, subscriptions: 1400, growth: 8.3 },
  { month: 'Jun', revenue: 55000, subscriptions: 1450, growth: 5.8 },
  { month: 'Jul', revenue: 58000, subscriptions: 1500, growth: 5.5 },
  { month: 'Aug', revenue: 62000, subscriptions: 1550, growth: 6.9 },
  { month: 'Sep', revenue: 65000, subscriptions: 1600, growth: 4.8 },
  { month: 'Oct', revenue: 68000, subscriptions: 1650, growth: 4.6 },
  { month: 'Nov', revenue: 72000, subscriptions: 1700, growth: 5.9 },
  { month: 'Dec', revenue: 75000, subscriptions: 1750, growth: 4.2 },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(value);
};

export function RevenueChart({
  data = defaultData,
  className,
  loading = false,
  type = 'area',
  showSubscriptions = false,
}: RevenueChartProps) {
  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="h-6 w-32 bg-muted rounded animate-pulse"></div>
            <div className="h-4 w-4 bg-muted rounded animate-pulse"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80 bg-muted rounded animate-pulse"></div>
        </CardContent>
      </Card>
    );
  }

  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const averageGrowth = data.reduce((sum, item) => sum + (item.growth || 0), 0) / data.length;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border bg-background p-3 shadow-md">
          <p className="font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm">
                {entry.dataKey === 'revenue' ? 'Revenue' : 'Subscriptions'}:{' '}
                {entry.dataKey === 'revenue'
                  ? formatCurrency(entry.value)
                  : formatNumber(entry.value)}
              </span>
            </div>
          ))}
          {payload[0]?.payload?.growth && (
            <p className="text-sm text-muted-foreground mt-1">
              Growth: +{payload[0].payload.growth}%
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5" />
              <span>Revenue Overview</span>
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Monthly recurring revenue and growth
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
            <div className="flex items-center space-x-1 text-sm text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+{averageGrowth.toFixed(1)}% avg growth</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {type === 'area' ? (
              <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  {showSubscriptions && (
                    <linearGradient id="subscriptionsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  )}
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  className="text-xs"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  className="text-xs"
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  fill="url(#revenueGradient)"
                  strokeWidth={2}
                />
                {showSubscriptions && (
                  <Area
                    type="monotone"
                    dataKey="subscriptions"
                    stroke="#10b981"
                    fill="url(#subscriptionsGradient)"
                    strokeWidth={2}
                  />
                )}
              </AreaChart>
            ) : (
              <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  className="text-xs"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  className="text-xs"
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
                />
                {showSubscriptions && (
                  <Line
                    type="monotone"
                    dataKey="subscriptions"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
                  />
                )}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}



