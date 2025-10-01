'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Smartphone, 
  Monitor, 
  Tablet, 
  Laptop,
  Users,
  Activity,
  Clock
} from 'lucide-react';
import { DeviceData } from '@/types/visitor';
import { cn } from '@/lib/utils';

export interface DeviceChartProps {
  data?: DeviceData[];
  className?: string;
  loading?: boolean;
}

const defaultData: DeviceData[] = [
  {
    device: 'Desktop',
    visitors: 67890,
    percentage: 54.1,
    averageSessionDuration: 4.2,
  },
  {
    device: 'Mobile',
    visitors: 45230,
    percentage: 36.1,
    averageSessionDuration: 2.8,
  },
  {
    device: 'Tablet',
    visitors: 12310,
    percentage: 9.8,
    averageSessionDuration: 3.5,
  },
];

const getDeviceIcon = (device: string) => {
  switch (device.toLowerCase()) {
    case 'desktop':
      return <Monitor className="h-4 w-4" />;
    case 'mobile':
      return <Smartphone className="h-4 w-4" />;
    case 'tablet':
      return <Tablet className="h-4 w-4" />;
    case 'laptop':
      return <Laptop className="h-4 w-4" />;
    default:
      return <Monitor className="h-4 w-4" />;
  }
};

const getDeviceColor = (device: string) => {
  switch (device.toLowerCase()) {
    case 'desktop':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
    case 'mobile':
      return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
    case 'tablet':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
    case 'laptop':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
  }
};

export function DeviceChart({
  data = defaultData,
  className,
  loading = false,
}: DeviceChartProps) {
  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <div className="h-6 w-32 bg-muted rounded animate-pulse"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
                  <div className="h-4 w-16 bg-muted rounded animate-pulse"></div>
                </div>
                <div className="h-2 bg-muted rounded animate-pulse"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const totalVisitors = data.reduce((sum, item) => sum + item.visitors, 0);
  const averageSessionDuration = data.reduce((sum, item) => sum + item.averageSessionDuration, 0) / data.length;

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Monitor className="h-5 w-5" />
          <span>Device Types</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Visitor distribution by device type and usage patterns
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {data.map((item, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-muted-foreground">
                    {getDeviceIcon(item.device)}
                  </div>
                  <div>
                    <div className="font-medium">{item.device}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.visitors.toLocaleString()} visitors
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className={getDeviceColor(item.device)}>
                    {item.percentage}%
                  </Badge>
                </div>
              </div>
              
              <Progress value={item.percentage} className="h-2" />
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Users className="h-3 w-3" />
                  <span>{item.visitors.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{item.averageSessionDuration.toFixed(1)}m avg session</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{totalVisitors.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Total Visitors</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Activity className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{averageSessionDuration.toFixed(1)}m</div>
              <div className="text-xs text-muted-foreground">Avg Session</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}



