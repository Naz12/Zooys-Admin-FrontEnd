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
  BarChart,
  Bar,
} from 'recharts';
import { Eye, TrendingUp, Users, Activity } from 'lucide-react';
import { VisitorChartData } from '@/types/visitor';
import { cn } from '@/lib/utils';

export interface VisitorChartProps {
  data?: VisitorChartData[];
  className?: string;
  loading?: boolean;
  type?: 'line' | 'area' | 'bar';
  showUniqueVisitors?: boolean;
  showPageViews?: boolean;
  showSessions?: boolean;
  showBounceRate?: boolean;
}

const defaultData: VisitorChartData[] = [
  { date: '2024-01-01', visitors: 1200, uniqueVisitors: 950, pageViews: 3400, sessions: 1100, bounceRate: 35.2 },
  { date: '2024-01-02', visitors: 1350, uniqueVisitors: 1100, pageViews: 3800, sessions: 1250, bounceRate: 32.8 },
  { date: '2024-01-03', visitors: 1500, uniqueVisitors: 1200, pageViews: 4200, sessions: 1400, bounceRate: 30.5 },
  { date: '2024-01-04', visitors: 1420, uniqueVisitors: 1150, pageViews: 4000, sessions: 1350, bounceRate: 33.1 },
  { date: '2024-01-05', visitors: 1680, uniqueVisitors: 1350, pageViews: 4800, sessions: 1600, bounceRate: 28.9 },
  { date: '2024-01-06', visitors: 1850, uniqueVisitors: 1500, pageViews: 5200, sessions: 1750, bounceRate: 26.4 },
  { date: '2024-01-07', visitors: 1920, uniqueVisitors: 1550, pageViews: 5400, sessions: 1800, bounceRate: 25.8 },
];

const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(value);
};

const formatPercentage = (value: number) => {
  return `${value.toFixed(1)}%`;
};

export function VisitorChart({
  data = defaultData,
  className,
  loading = false,
  type = 'area',
  showUniqueVisitors = true,
  showPageViews = true,
  showSessions = true,
  showBounceRate = true,
}: VisitorChartProps) {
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

  const totalVisitors = data.reduce((sum, item) => sum + item.visitors, 0);
  const totalUniqueVisitors = data.reduce((sum, item) => sum + item.uniqueVisitors, 0);
  const totalPageViews = data.reduce((sum, item) => sum + item.pageViews, 0);
  const totalSessions = data.reduce((sum, item) => sum + item.sessions, 0);
  const averageBounceRate = data.reduce((sum, item) => sum + item.bounceRate, 0) / data.length;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border bg-background p-3 shadow-md">
          <p className="font-medium">{new Date(label).toLocaleDateString()}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm">
                {entry.dataKey === 'visitors' && 'Visitors'}
                {entry.dataKey === 'uniqueVisitors' && 'Unique Visitors'}
                {entry.dataKey === 'pageViews' && 'Page Views'}
                {entry.dataKey === 'sessions' && 'Sessions'}
                {entry.dataKey === 'bounceRate' && 'Bounce Rate'}:{' '}
                {entry.dataKey === 'bounceRate'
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
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              className="text-xs"
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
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
              dataKey="visitors"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
            />
            {showUniqueVisitors && (
              <Line
                type="monotone"
                dataKey="uniqueVisitors"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
              />
            )}
            {showPageViews && (
              <Line
                type="monotone"
                dataKey="pageViews"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#f59e0b', strokeWidth: 2 }}
              />
            )}
            {showSessions && (
              <Line
                type="monotone"
                dataKey="sessions"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#8b5cf6', strokeWidth: 2 }}
              />
            )}
            {showBounceRate && (
              <Line
                type="monotone"
                dataKey="bounceRate"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2 }}
              />
            )}
          </LineChart>
        );

      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              className="text-xs"
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              className="text-xs"
              tickFormatter={formatNumber}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="visitors"
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
            />
            {showUniqueVisitors && (
              <Bar
                dataKey="uniqueVisitors"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
              />
            )}
            {showPageViews && (
              <Bar
                dataKey="pageViews"
                fill="#f59e0b"
                radius={[4, 4, 0, 0]}
              />
            )}
            {showSessions && (
              <Bar
                dataKey="sessions"
                fill="#8b5cf6"
                radius={[4, 4, 0, 0]}
              />
            )}
          </BarChart>
        );

      case 'area':
      default:
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              {showUniqueVisitors && (
                <linearGradient id="uniqueVisitorsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              )}
              {showPageViews && (
                <linearGradient id="pageViewsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              )}
              {showSessions && (
                <linearGradient id="sessionsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              )}
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              className="text-xs"
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              className="text-xs"
              tickFormatter={formatNumber}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="visitors"
              stroke="#3b82f6"
              fill="url(#visitorsGradient)"
              strokeWidth={2}
            />
            {showUniqueVisitors && (
              <Area
                type="monotone"
                dataKey="uniqueVisitors"
                stroke="#10b981"
                fill="url(#uniqueVisitorsGradient)"
                strokeWidth={2}
              />
            )}
            {showPageViews && (
              <Area
                type="monotone"
                dataKey="pageViews"
                stroke="#f59e0b"
                fill="url(#pageViewsGradient)"
                strokeWidth={2}
              />
            )}
            {showSessions && (
              <Area
                type="monotone"
                dataKey="sessions"
                stroke="#8b5cf6"
                fill="url(#sessionsGradient)"
                strokeWidth={2}
              />
            )}
          </AreaChart>
        );
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>Visitor Analytics</span>
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Daily visitor trends and engagement metrics
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{formatNumber(totalVisitors)}</div>
            <div className="flex items-center space-x-1 text-sm text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+12.5% from last week</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
        
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{formatNumber(totalUniqueVisitors)}</div>
              <div className="text-xs text-muted-foreground">Unique Visitors</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Activity className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{formatNumber(totalPageViews)}</div>
              <div className="text-xs text-muted-foreground">Page Views</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Eye className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{formatNumber(totalSessions)}</div>
              <div className="text-xs text-muted-foreground">Sessions</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{formatPercentage(averageBounceRate)}</div>
              <div className="text-xs text-muted-foreground">Avg Bounce Rate</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}



