'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { PlanTable } from '@/components/plans/PlanTable';
import { PlanForm } from '@/components/plans/PlanForm';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function PlansPage() {
  const [isCreatePlanOpen, setIsCreatePlanOpen] = useState(false);

  const handleCreatePlanSuccess = () => {
    // The PlanTable will automatically refresh due to query invalidation
    console.log('Plan created successfully');
  };

  return (
    <div className="space-y-6">
      <Navigation
        title="Plans"
        description="Manage your subscription plans and pricing"
        actions={
          <Button onClick={() => setIsCreatePlanOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Plan
          </Button>
        }
      />

      <PlanTable />

      <PlanForm
        open={isCreatePlanOpen}
        onOpenChange={setIsCreatePlanOpen}
        onSuccess={handleCreatePlanSuccess}
      />
    </div>
  );
}
