'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  FileText,
  Wrench,
  Eye,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Bell,
  HelpCircle,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface NavigationItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  badge?: string | number;
  children?: NavigationItem[];
}

const navigationItems: NavigationItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    title: 'Users',
    href: '/users',
    icon: <Users className="h-4 w-4" />,
    badge: '12',
  },
  {
    title: 'Plans',
    href: '/plans',
    icon: <CreditCard className="h-4 w-4" />,
  },
  {
    title: 'Subscriptions',
    href: '/subscriptions',
    icon: <FileText className="h-4 w-4" />,
    badge: '3',
  },
  {
    title: 'Tools',
    href: '/tools',
    icon: <Wrench className="h-4 w-4" />,
  },
  {
    title: 'Visitors',
    href: '/visitors',
    icon: <Eye className="h-4 w-4" />,
  },
  {
    title: 'Reports',
    href: '/reports',
    icon: <BarChart3 className="h-4 w-4" />,
  },
  {
    title: 'System',
    href: '/system',
    icon: <Settings className="h-4 w-4" />,
  },
];

export interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { admin, logout } = useAuth();
  const router = useRouter();

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard' || pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <div
      className={cn(
        'flex h-full flex-col border-r bg-background transition-all duration-300',
        collapsed ? 'w-16' : 'w-64',
        className
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">A</span>
            </div>
            <span className="font-semibold text-lg">Admin</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleCollapsed}
          className="h-8 w-8 p-0"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigationItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant={isActive(item.href) ? 'secondary' : 'ghost'}
              className={cn(
                'w-full justify-start h-10',
                collapsed ? 'px-2' : 'px-3',
                isActive(item.href) && 'bg-secondary text-secondary-foreground'
              )}
            >
              <div className="flex items-center space-x-3">
                {item.icon}
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.title}</span>
                    {item.badge && (
                      <Badge variant="secondary" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
              </div>
            </Button>
          </Link>
        ))}
      </nav>

      <Separator />

      {/* User Section */}
      <div className="p-4 space-y-2">
        {!collapsed && (
          <div className="flex items-center space-x-3 p-2 rounded-lg bg-muted/50">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <User className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{admin?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{admin?.email}</p>
            </div>
          </div>
        )}
        
        <div className="flex space-x-1">
          <Button
            variant="ghost"
            size="sm"
            className={cn('flex-1', collapsed ? 'px-2' : 'px-3')}
            title="Profile"
            onClick={() => router.push('/profile')}
          >
            <User className="h-4 w-4" />
            {!collapsed && <span className="ml-2">Profile</span>}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className={cn('flex-1', collapsed ? 'px-2' : 'px-3')}
            title="Settings"
            onClick={() => router.push('/settings')}
          >
            <Settings className="h-4 w-4" />
            {!collapsed && <span className="ml-2">Settings</span>}
          </Button>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className={cn('w-full justify-start text-destructive hover:text-destructive', collapsed ? 'px-2' : 'px-3')}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span className="ml-2">Sign out</span>}
        </Button>
      </div>
    </div>
  );
}


