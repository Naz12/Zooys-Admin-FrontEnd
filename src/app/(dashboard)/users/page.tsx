'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { UserTable } from '@/components/users/UserTable';
import { UserForm } from '@/components/users/UserForm';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function UsersPage() {
  const [isCreateUserOpen, setIsCreateUserOpen] = useState(false);

  const handleCreateUserSuccess = () => {
    // The UserTable will automatically refresh due to query invalidation
    console.log('User created successfully');
  };

  return (
    <div className="space-y-6">
      <Navigation
        title="Users"
        description="Manage your users and their subscriptions"
        actions={
          <Button onClick={() => setIsCreateUserOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        }
      />

      <UserTable />

      <UserForm
        open={isCreateUserOpen}
        onOpenChange={setIsCreateUserOpen}
        onSuccess={handleCreateUserSuccess}
      />
    </div>
  );
}
