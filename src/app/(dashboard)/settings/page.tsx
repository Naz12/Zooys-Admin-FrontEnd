'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { AccountSettings } from '@/components/settings/AccountSettings';
import { SecuritySettings } from '@/components/settings/SecuritySettings';
import { PreferencesSettings } from '@/components/settings/PreferencesSettings';
import { DangerZone } from '@/components/settings/DangerZone';
import { 
  User, 
  Shield, 
  Settings, 
  AlertTriangle,
  ChevronRight,
  CheckCircle,
  Clock,
  Globe,
  Bell,
  Palette
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SettingsTab {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  badge?: string;
  status?: 'active' | 'inactive' | 'warning';
}

const settingsTabs: SettingsTab[] = [
  {
    id: 'account',
    title: 'Account Settings',
    description: 'Manage your personal information and account details',
    icon: <User className="h-5 w-5" />,
    href: '/settings/account',
    status: 'active'
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Password, two-factor authentication, and session management',
    icon: <Shield className="h-5 w-5" />,
    href: '/settings/security',
    status: 'warning'
  },
  {
    id: 'preferences',
    title: 'Preferences',
    description: 'Display, notifications, and user experience settings',
    icon: <Settings className="h-5 w-5" />,
    href: '/settings/preferences',
    status: 'active'
  }
];

export default function SettingsPage() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'warning':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'inactive':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4" />;
      case 'inactive':
        return <Clock className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your account settings and preferences</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>
                Choose a category to manage your settings
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <nav className="space-y-1">
                {settingsTabs.map((tab) => (
                  <Link key={tab.id} href={tab.href}>
                    <div
                      className={cn(
                        'flex items-center justify-between p-4 hover:bg-muted/50 transition-colors',
                        pathname === tab.href && 'bg-muted border-r-2 border-primary'
                      )}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={cn(
                          'p-2 rounded-lg',
                          pathname === tab.href ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        )}>
                          {tab.icon}
                        </div>
                        <div>
                          <p className="font-medium">{tab.title}</p>
                          <p className="text-sm text-muted-foreground">{tab.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {tab.status && (
                          <div className={cn(
                            'flex items-center space-x-1 px-2 py-1 rounded-full text-xs border',
                            getStatusColor(tab.status)
                          )}>
                            {getStatusIcon(tab.status)}
                            <span className="capitalize">{tab.status}</span>
                          </div>
                        )}
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  </Link>
                ))}
              </nav>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Globe className="mr-2 h-4 w-4" />
                Export Data
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Bell className="mr-2 h-4 w-4" />
                Notification Settings
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Palette className="mr-2 h-4 w-4" />
                Theme Settings
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2">
          {pathname === '/settings' && (
            <div className="space-y-6">
              {/* Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>Settings Overview</CardTitle>
                  <CardDescription>
                    Manage your account settings and preferences from one place
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <h4 className="font-medium">Account Security</h4>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">Password Set</Badge>
                        <Badge variant="destructive">2FA Disabled</Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-medium">Preferences</h4>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">Light Theme</Badge>
                        <Badge variant="outline">English</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Security Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="mr-2 h-5 w-5 text-yellow-500" />
                    Security Recommendations
                  </CardTitle>
                  <CardDescription>
                    Improve your account security with these recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="font-medium">Enable Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                    </div>
                    <Button size="sm">Enable</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Review Active Sessions</p>
                        <p className="text-sm text-muted-foreground">
                          Check and manage your active login sessions
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">Review</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Account Settings */}
          {pathname === '/settings/account' && <AccountSettings />}

          {/* Security Settings */}
          {pathname === '/settings/security' && <SecuritySettings />}

          {/* Preferences Settings */}
          {pathname === '/settings/preferences' && <PreferencesSettings />}
        </div>
      </div>

      {/* Danger Zone */}
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="flex items-center text-destructive">
            <AlertTriangle className="mr-2 h-5 w-5" />
            Danger Zone
          </CardTitle>
          <CardDescription>
            Irreversible and destructive actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DangerZone />
        </CardContent>
      </Card>
    </div>
  );
}

