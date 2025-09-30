'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { SubscriptionTable } from '@/components/subscriptions/SubscriptionTable';
import { SubscriptionForm } from '@/components/subscriptions/SubscriptionForm';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function SubscriptionsPage() {
  const [isCreateSubscriptionOpen, setIsCreateSubscriptionOpen] = useState(false);

  const handleCreateSubscriptionSuccess = () => {
    // The SubscriptionTable will automatically refresh due to query invalidation
    console.log('Subscription created successfully');
  };

  return (
    <div className="space-y-6">
      <Navigation
        title="Subscriptions"
        description="Manage user subscriptions and billing"
        actions={
          <Button onClick={() => setIsCreateSubscriptionOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Subscription
          </Button>
        }
      />

      <SubscriptionTable />

      <SubscriptionForm
        open={isCreateSubscriptionOpen}
        onOpenChange={setIsCreateSubscriptionOpen}
        onSuccess={handleCreateSubscriptionSuccess}
      />
    </div>
  );
}