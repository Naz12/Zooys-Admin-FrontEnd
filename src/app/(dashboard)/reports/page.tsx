'use client';

import React from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, BarChart3, Calendar, Filter } from 'lucide-react';

// Mock data for demonstration
const mockReports = [
  {
    id: '1',
    name: 'Monthly Revenue Report',
    description: 'Comprehensive revenue analysis for the current month',
    type: 'Revenue',
    status: 'ready',
    lastGenerated: '2024-01-15',
    size: '2.4 MB',
    format: 'PDF',
  },
  {
    id: '2',
    name: 'User Analytics Report',
    description: 'Detailed user behavior and engagement metrics',
    type: 'Analytics',
    status: 'generating',
    lastGenerated: '2024-01-14',
    size: '1.8 MB',
    format: 'Excel',
  },
  {
    id: '3',
    name: 'Subscription Overview',
    description: 'Subscription metrics and churn analysis',
    type: 'Subscriptions',
    status: 'ready',
    lastGenerated: '2024-01-13',
    size: '3.1 MB',
    format: 'CSV',
  },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <Navigation
        title="Reports"
        description="Generate and download comprehensive reports"
        actions={
          <div className="flex space-x-2">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button>
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        }
      />

      <div className="grid gap-6">
        {mockReports.map((report) => (
          <Card key={report.id} className="card-interactive">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>{report.name}</span>
                </CardTitle>
                <Badge 
                  variant={
                    report.status === 'ready' ? 'default' :
                    report.status === 'generating' ? 'secondary' : 'destructive'
                  }
                >
                  {report.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{report.description}</p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{report.type}</div>
                    <div className="text-sm text-muted-foreground">Type</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">
                      {new Date(report.lastGenerated).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Last Generated</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{report.size}</div>
                    <div className="text-sm text-muted-foreground">File Size</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Download className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{report.format}</div>
                    <div className="text-sm text-muted-foreground">Format</div>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2 mt-4">
                {report.status === 'ready' && (
                  <Button variant="outline" size="sm">
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                )}
                <Button variant="outline" size="sm">
                  View Details
                </Button>
                <Button variant="outline" size="sm">
                  Schedule
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}



