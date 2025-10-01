'use client';

import React from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Settings, 
  Server, 
  Database, 
  Cpu, 
  HardDrive, 
  Wifi, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw
} from 'lucide-react';

// Mock data for demonstration
const mockSystemHealth = {
  status: 'healthy',
  uptime: '99.9%',
  responseTime: '120ms',
  lastCheck: '2024-01-15T10:30:00Z',
};

const mockSystemMetrics = [
  {
    name: 'CPU Usage',
    value: 45,
    status: 'good',
    icon: Cpu,
  },
  {
    name: 'Memory Usage',
    value: 68,
    status: 'warning',
    icon: HardDrive,
  },
  {
    name: 'Disk Usage',
    value: 32,
    status: 'good',
    icon: Database,
  },
  {
    name: 'Network',
    value: 85,
    status: 'good',
    icon: Wifi,
  },
];

const mockServices = [
  {
    name: 'API Server',
    status: 'running',
    uptime: '15 days',
    lastRestart: '2024-01-01',
  },
  {
    name: 'Database',
    status: 'running',
    uptime: '15 days',
    lastRestart: '2024-01-01',
  },
  {
    name: 'Cache Server',
    status: 'running',
    uptime: '15 days',
    lastRestart: '2024-01-01',
  },
  {
    name: 'Background Jobs',
    status: 'running',
    uptime: '15 days',
    lastRestart: '2024-01-01',
  },
];

export default function SystemPage() {
  return (
    <div className="space-y-6">
      <Navigation
        title="System"
        description="Monitor system health and performance"
        actions={
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        }
      />

      {/* System Health Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="text-lg font-bold capitalize">{mockSystemHealth.status}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Last checked: {new Date(mockSystemHealth.lastCheck).toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Uptime</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSystemHealth.uptime}</div>
            <p className="text-xs text-muted-foreground">
              Last 30 days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Wifi className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockSystemHealth.responseTime}</div>
            <p className="text-xs text-muted-foreground">
              Average response time
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockServices.length}</div>
            <p className="text-xs text-muted-foreground">
              All services running
            </p>
          </CardContent>
        </Card>
      </div>

      {/* System Metrics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Cpu className="h-5 w-5" />
              <span>System Metrics</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockSystemMetrics.map((metric, index) => {
              const IconComponent = metric.icon;
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <IconComponent className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{metric.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{metric.value}%</span>
                      {metric.status === 'good' && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {metric.status === 'warning' && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                      {metric.status === 'error' && <XCircle className="h-4 w-4 text-red-500" />}
                    </div>
                  </div>
                  <Progress 
                    value={metric.value} 
                    className="h-2"
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Server className="h-5 w-5" />
              <span>Services Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockServices.map((service, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <div>
                      <div className="font-medium">{service.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Uptime: {service.uptime}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {service.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



