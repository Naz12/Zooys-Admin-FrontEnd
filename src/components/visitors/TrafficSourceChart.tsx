'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  ExternalLink, 
  Mail, 
  Users,
  Activity,
  TrendingUp,
  Globe
} from 'lucide-react';
import { TrafficSource } from '@/types/visitor';
import { cn } from '@/lib/utils';

export interface TrafficSourceChartProps {
  data?: TrafficSource[];
  className?: string;
  loading?: boolean;
}

const defaultData: TrafficSource[] = [
  {
    source: 'Organic Search',
    visitors: 45230,
    percentage: 36.1,
    conversionRate: 3.2,
    averageSessionDuration: 4.2,
  },
  {
    source: 'Direct',
    visitors: 32150,
    percentage: 25.7,
    conversionRate: 4.8,
    averageSessionDuration: 5.1,
  },
  {
    source: 'Social Media',
    visitors: 18920,
    percentage: 15.1,
    conversionRate: 2.1,
    averageSessionDuration: 3.8,
  },
  {
    source: 'Referral',
    visitors: 12340,
    percentage: 9.9,
    conversionRate: 3.5,
    averageSessionDuration: 4.5,
  },
  {
    source: 'Email',
    visitors: 8760,
    percentage: 7.0,
    conversionRate: 5.2,
    averageSessionDuration: 4.8,
  },
  {
    source: 'Paid Search',
    visitors: 5430,
    percentage: 4.3,
    conversionRate: 2.8,
    averageSessionDuration: 3.2,
  },
  {
    source: 'Display Ads',
    visitors: 3210,
    percentage: 2.6,
    conversionRate: 1.9,
    averageSessionDuration: 2.9,
  },
];

const getSourceIcon = (source: string) => {
  switch (source.toLowerCase()) {
    case 'organic search':
      return <Search className="h-4 w-4" />;
    case 'direct':
      return <Globe className="h-4 w-4" />;
    case 'social media':
      return <Users className="h-4 w-4" />;
    case 'referral':
      return <ExternalLink className="h-4 w-4" />;
    case 'email':
      return <Mail className="h-4 w-4" />;
    case 'paid search':
      return <Search className="h-4 w-4" />;
    case 'display ads':
      return <Activity className="h-4 w-4" />;
    default:
      return <Globe className="h-4 w-4" />;
  }
};

const getSourceColor = (source: string) => {
  switch (source.toLowerCase()) {
    case 'organic search':
      return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
    case 'direct':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
    case 'social media':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
    case 'referral':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
    case 'email':
      return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
    case 'paid search':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
    case 'display ads':
      return 'bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
  }
};

export function TrafficSourceChart({
  data = defaultData,
  className,
  loading = false,
}: TrafficSourceChartProps) {
  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <div className="h-6 w-32 bg-muted rounded animate-pulse"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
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
  const averageConversionRate = data.reduce((sum, item) => sum + item.conversionRate, 0) / data.length;
  const averageSessionDuration = data.reduce((sum, item) => sum + item.averageSessionDuration, 0) / data.length;

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Globe className="h-5 w-5" />
          <span>Traffic Sources</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Visitor acquisition channels and performance metrics
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-muted-foreground">
                    {getSourceIcon(item.source)}
                  </div>
                  <div>
                    <div className="font-medium">{item.source}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.visitors.toLocaleString()} visitors
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className={getSourceColor(item.source)}>
                    {item.percentage}%
                  </Badge>
                </div>
              </div>
              
              <Progress value={item.percentage} className="h-2" />
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Users className="h-3 w-3" />
                  <span>{item.visitors.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <TrendingUp className="h-3 w-3" />
                  <span>{item.conversionRate}% conversion</span>
                </div>
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Activity className="h-3 w-3" />
                  <span>{item.averageSessionDuration.toFixed(1)}m avg</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{totalVisitors.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Total Visitors</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{averageConversionRate.toFixed(1)}%</div>
              <div className="text-xs text-muted-foreground">Avg Conversion</div>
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



