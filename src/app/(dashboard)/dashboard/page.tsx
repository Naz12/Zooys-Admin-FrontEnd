'use client';

import React from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { UserGrowthChart } from '@/components/dashboard/UserGrowthChart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  CreditCard, 
  DollarSign, 
  TrendingUp,
  Activity,
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Navigation
        title="Dashboard"
        description="Overview of your admin dashboard and key metrics"
        actions={
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        }
      />

      {/* Stats Cards */}
      <StatsCards />

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <UserGrowthChart />
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  action: 'New user registered',
                  user: 'John Doe',
                  time: '2 minutes ago',
                  type: 'user',
                  trend: 'up'
                },
                {
                  action: 'Payment received',
                  amount: '$99.00',
                  user: 'Jane Smith',
                  time: '1 hour ago',
                  type: 'payment',
                  trend: 'up'
                },
                {
                  action: 'Subscription cancelled',
                  user: 'Bob Johnson',
                  time: '3 hours ago',
                  type: 'subscription',
                  trend: 'down'
                },
                {
                  action: 'New plan created',
                  plan: 'Enterprise',
                  time: '5 hours ago',
                  type: 'plan',
                  trend: 'up'
                },
                {
                  action: 'System maintenance',
                  time: '1 day ago',
                  type: 'system',
                  trend: 'neutral'
                }
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 rounded-lg border">
                  <div className={`p-2 rounded-full ${
                    activity.type === 'user' ? 'bg-blue-100 text-blue-600' :
                    activity.type === 'payment' ? 'bg-green-100 text-green-600' :
                    activity.type === 'subscription' ? 'bg-red-100 text-red-600' :
                    activity.type === 'plan' ? 'bg-purple-100 text-purple-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {activity.type === 'user' && <Users className="h-4 w-4" />}
                    {activity.type === 'payment' && <DollarSign className="h-4 w-4" />}
                    {activity.type === 'subscription' && <CreditCard className="h-4 w-4" />}
                    {activity.type === 'plan' && <TrendingUp className="h-4 w-4" />}
                    {activity.type === 'system' && <Activity className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {activity.action}
                      {activity.user && <span className="text-muted-foreground"> by {activity.user}</span>}
                      {activity.amount && <span className="text-green-600 font-medium"> {activity.amount}</span>}
                      {activity.plan && <span className="text-purple-600 font-medium"> {activity.plan}</span>}
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {activity.trend === 'up' && (
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                    )}
                    {activity.trend === 'down' && (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                    <Badge variant="outline" className="text-xs">
                      {activity.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Add New User
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <CreditCard className="h-4 w-4 mr-2" />
              Create Plan
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <DollarSign className="h-4 w-4 mr-2" />
              View Reports
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Activity className="h-4 w-4 mr-2" />
              System Status
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



