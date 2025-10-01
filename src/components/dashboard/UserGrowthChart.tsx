'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  ComposedChart,
} from 'recharts';
import { Users, TrendingUp, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface UserGrowthData {
  month: string;
  newUsers: number;
  totalUsers: number;
  activeUsers: number;
  churnRate?: number;
}

export interface UserGrowthChartProps {
  data?: UserGrowthData[];
  className?: string;
  loading?: boolean;
  type?: 'bar' | 'line' | 'composed';
  showChurnRate?: boolean;
}

const defaultData: UserGrowthData[] = [
  { month: 'Jan', newUsers: 1200, totalUsers: 12000, activeUsers: 10800, churnRate: 2.1 },
  { month: 'Feb', newUsers: 1350, totalUsers: 13350, activeUsers: 12000, churnRate: 1.8 },
  { month: 'Mar', newUsers: 1500, totalUsers: 14850, activeUsers: 13320, churnRate: 2.3 },
  { month: 'Apr', newUsers: 1650, totalUsers: 16500, activeUsers: 14850, churnRate: 1.9 },
  { month: 'May', newUsers: 1800, totalUsers: 18300, activeUsers: 16470, churnRate: 2.0 },
  { month: 'Jun', newUsers: 1950, totalUsers: 20250, activeUsers: 18225, churnRate: 1.7 },
  { month: 'Jul', newUsers: 2100, totalUsers: 22350, activeUsers: 20115, churnRate: 1.9 },
  { month: 'Aug', newUsers: 2250, totalUsers: 24600, activeUsers: 22140, churnRate: 1.6 },
  { month: 'Sep', newUsers: 2400, totalUsers: 27000, activeUsers: 24300, churnRate: 1.8 },
  { month: 'Oct', newUsers: 2550, totalUsers: 29550, activeUsers: 26595, churnRate: 1.5 },
  { month: 'Nov', newUsers: 2700, totalUsers: 32250, activeUsers: 29025, churnRate: 1.7 },
  { month: 'Dec', newUsers: 2850, totalUsers: 35100, activeUsers: 31590, churnRate: 1.4 },
];

const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(value);
};

const formatPercentage = (value: number) => {
  return `${value.toFixed(1)}%`;
};

export function UserGrowthChart({
  data = defaultData,
  className,
  loading = false,
  type = 'composed',
  showChurnRate = false,
}: UserGrowthChartProps) {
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

  const totalNewUsers = data.reduce((sum, item) => sum + item.newUsers, 0);
  const averageChurnRate = data.reduce((sum, item) => sum + (item.churnRate || 0), 0) / data.length;
  const latestTotalUsers = data[data.length - 1]?.totalUsers || 0;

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
                {entry.dataKey === 'newUsers' && 'New Users'}
                {entry.dataKey === 'totalUsers' && 'Total Users'}
                {entry.dataKey === 'activeUsers' && 'Active Users'}
                {entry.dataKey === 'churnRate' && 'Churn Rate'}:{' '}
                {entry.dataKey === 'churnRate'
                  ? formatPercentage(entry.value)
                  : formatNumber(entry.value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 5, right: 30, left: 20, bottom: 5 },
    };

    switch (type) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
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
              tickFormatter={formatNumber}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="newUsers"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="totalUsers"
              fill="#10b981"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        );

      case 'line':
        return (
          <LineChart {...commonProps}>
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
              tickFormatter={formatNumber}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="newUsers"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="totalUsers"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
            />
          </LineChart>
        );

      case 'composed':
      default:
        return (
          <ComposedChart {...commonProps}>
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
              tickFormatter={formatNumber}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="newUsers"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
            />
            <Line
              type="monotone"
              dataKey="totalUsers"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
            />
            {showChurnRate && (
              <Line
                type="monotone"
                dataKey="churnRate"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2 }}
              />
            )}
          </ComposedChart>
        );
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>User Growth</span>
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              New user registrations and total user base
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{formatNumber(latestTotalUsers)}</div>
            <div className="flex items-center space-x-1 text-sm text-green-600">
              <UserPlus className="h-3 w-3" />
              <span>+{formatNumber(totalNewUsers)} new users</span>
            </div>
            {showChurnRate && (
              <div className="text-xs text-muted-foreground">
                {formatPercentage(averageChurnRate)} avg churn rate
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}



