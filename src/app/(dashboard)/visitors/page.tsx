'use client';

import React from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Users, TrendingUp, Globe, Smartphone, Monitor } from 'lucide-react';

// Mock data for demonstration
const mockVisitorStats = {
  totalVisitors: 125430,
  uniqueVisitors: 98750,
  newVisitors: 45680,
  returningVisitors: 53070,
  averageSessionDuration: '3:45',
  bounceRate: 42.5,
  pagesPerSession: 4.2,
};

const mockGeographicData = [
  { country: 'United States', visitors: 45230, percentage: 36.1 },
  { country: 'United Kingdom', visitors: 18950, percentage: 15.1 },
  { country: 'Canada', visitors: 12340, percentage: 9.8 },
  { country: 'Germany', visitors: 9870, percentage: 7.9 },
  { country: 'France', visitors: 7650, percentage: 6.1 },
];

const mockDeviceData = [
  { device: 'Desktop', visitors: 67890, percentage: 54.1, icon: Monitor },
  { device: 'Mobile', visitors: 45230, percentage: 36.1, icon: Smartphone },
  { device: 'Tablet', visitors: 12310, percentage: 9.8, icon: Globe },
];

export default function VisitorsPage() {
  return (
    <div className="space-y-6">
      <Navigation
        title="Visitors"
        description="Analytics and insights about your website visitors"
      />

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockVisitorStats.totalVisitors.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unique Visitors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockVisitorStats.uniqueVisitors.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +15.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Session Duration</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockVisitorStats.averageSessionDuration}</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockVisitorStats.bounceRate}%</div>
            <p className="text-xs text-muted-foreground">
              -1.2% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Geographic Data */}
      <Card>
        <CardHeader>
          <CardTitle>Geographic Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockGeographicData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{item.country}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-muted-foreground">
                    {item.visitors.toLocaleString()} visitors
                  </span>
                  <Badge variant="secondary">{item.percentage}%</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Device Data */}
      <Card>
        <CardHeader>
          <CardTitle>Device Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockDeviceData.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <IconComponent className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{item.device}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">
                      {item.visitors.toLocaleString()} visitors
                    </span>
                    <Badge variant="secondary">{item.percentage}%</Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}