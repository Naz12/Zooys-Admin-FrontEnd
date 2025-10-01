'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, MapPin, Users, TrendingUp } from 'lucide-react';
import { GeographicData } from '@/types/visitor';
import { cn } from '@/lib/utils';

export interface GeographicChartProps {
  data?: GeographicData[];
  className?: string;
  loading?: boolean;
  maxItems?: number;
}

const defaultData: GeographicData[] = [
  {
    country: 'United States',
    region: 'North America',
    city: 'New York',
    visitors: 45230,
    percentage: 36.1,
    coordinates: { lat: 40.7128, lng: -74.0060 },
  },
  {
    country: 'United Kingdom',
    region: 'Europe',
    city: 'London',
    visitors: 18950,
    percentage: 15.1,
    coordinates: { lat: 51.5074, lng: -0.1278 },
  },
  {
    country: 'Canada',
    region: 'North America',
    city: 'Toronto',
    visitors: 12340,
    percentage: 9.8,
    coordinates: { lat: 43.6532, lng: -79.3832 },
  },
  {
    country: 'Germany',
    region: 'Europe',
    city: 'Berlin',
    visitors: 9870,
    percentage: 7.9,
    coordinates: { lat: 52.5200, lng: 13.4050 },
  },
  {
    country: 'France',
    region: 'Europe',
    city: 'Paris',
    visitors: 7650,
    percentage: 6.1,
    coordinates: { lat: 48.8566, lng: 2.3522 },
  },
  {
    country: 'Australia',
    region: 'Oceania',
    city: 'Sydney',
    visitors: 6540,
    percentage: 5.2,
    coordinates: { lat: -33.8688, lng: 151.2093 },
  },
  {
    country: 'Japan',
    region: 'Asia',
    city: 'Tokyo',
    visitors: 5430,
    percentage: 4.3,
    coordinates: { lat: 35.6762, lng: 139.6503 },
  },
  {
    country: 'Brazil',
    region: 'South America',
    city: 'São Paulo',
    visitors: 4320,
    percentage: 3.4,
    coordinates: { lat: -23.5505, lng: -46.6333 },
  },
];

const getRegionColor = (region: string) => {
  switch (region) {
    case 'North America':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
    case 'Europe':
      return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
    case 'Asia':
      return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
    case 'South America':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
    case 'Oceania':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
    case 'Africa':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
  }
};

export function GeographicChart({
  data = defaultData,
  className,
  loading = false,
  maxItems = 10,
}: GeographicChartProps) {
  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <div className="h-6 w-32 bg-muted rounded animate-pulse"></div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="h-4 w-4 bg-muted rounded animate-pulse"></div>
                <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
                <div className="h-4 w-16 bg-muted rounded animate-pulse"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const displayData = data.slice(0, maxItems);
  const totalVisitors = data.reduce((sum, item) => sum + item.visitors, 0);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Globe className="h-5 w-5" />
          <span>Geographic Distribution</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Visitor distribution by country and region
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayData.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{item.country}</div>
                    <div className="text-sm text-muted-foreground">{item.city}</div>
                  </div>
                </div>
                <Badge variant="outline" className={getRegionColor(item.region)}>
                  {item.region}
                </Badge>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    <span className="font-medium">{item.visitors.toLocaleString()}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.percentage}% of total
                  </div>
                </div>
                
                <div className="w-20 bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {data.length > maxItems && (
          <div className="mt-4 text-center">
            <Badge variant="outline" className="text-xs">
              +{data.length - maxItems} more countries
            </Badge>
          </div>
        )}
        
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t">
          <div className="flex items-center space-x-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{data.length}</div>
              <div className="text-xs text-muted-foreground">Countries</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-medium">{totalVisitors.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Total Visitors</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}



