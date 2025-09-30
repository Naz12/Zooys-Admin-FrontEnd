'use client';

import React from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { ToolTable } from '@/components/tools/ToolTable';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function ToolsPage() {
  return (
    <div className="space-y-6">
      <Navigation
        title="Tools"
        description="Manage your tools and their usage"
        actions={
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Tool
          </Button>
        }
      />

      <ToolTable />
    </div>
  );
}