'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { 
  Calendar, 
  CreditCard, 
  User, 
  DollarSign,
  Clock
} from 'lucide-react';
import { CreateSubscriptionFormData, UpdateSubscriptionFormData, createSubscriptionSchema, updateSubscriptionSchema } from '@/lib/validations';
import { useCreateSubscription, useUpdateSubscription } from '@/hooks/useSubscriptions';
import { useUsers } from '@/hooks/useUsers';
import { usePlans } from '@/hooks/usePlans';
import { cn } from '@/lib/utils';

export interface SubscriptionFormProps {
  subscription?: any; // Subscription type for editing
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function SubscriptionForm({ subscription, open, onOpenChange, onSuccess }: SubscriptionFormProps) {
  const isEditing = !!subscription;
  const createSubscription = useCreateSubscription();
  const updateSubscription = useUpdateSubscription();
  
  // Fetch real users and plans from API
  const { data: usersData, isLoading: usersLoading } = useUsers();
  const { data: plansData, isLoading: plansLoading } = usePlans();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<CreateSubscriptionFormData | UpdateSubscriptionFormData>({
    resolver: zodResolver(isEditing ? updateSubscriptionSchema : createSubscriptionSchema),
    defaultValues: isEditing ? {
      plan_id: subscription.plan_id,
      active: subscription.active,
      starts_at: subscription.starts_at,
      ends_at: subscription.ends_at,
    } : {
      user_id: '',
      plan_id: '',
      active: true,
      starts_at: '',
      ends_at: '',
      stripe_id: '',
      stripe_customer_id: '',
    },
  });

  const onSubmit = async (data: CreateSubscriptionFormData | UpdateSubscriptionFormData) => {
    try {
      if (isEditing) {
        await updateSubscription.mutateAsync({ id: subscription.id, data: data as UpdateSubscriptionFormData });
      } else {
        // For creating subscriptions, send the data in the format the API expects
        const createData = {
          user_id: parseInt((data as CreateSubscriptionFormData).user_id),
          plan_id: parseInt((data as CreateSubscriptionFormData).plan_id),
          active: (data as CreateSubscriptionFormData).active,
          starts_at: (data as CreateSubscriptionFormData).starts_at,
          ends_at: (data as CreateSubscriptionFormData).ends_at,
          stripe_id: (data as CreateSubscriptionFormData).stripe_id,
          stripe_customer_id: (data as CreateSubscriptionFormData).stripe_customer_id,
        };
        await createSubscription.mutateAsync(createData);
      }
      reset();
      onOpenChange(false);
      onSuccess?.();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleClose = () => {
    reset();
    onOpenChange(false);
  };

  // Transform API data for dropdowns
  const users = usersData?.data?.map((user: any) => ({
    id: user.id.toString(),
    name: user.name,
    email: user.email,
  })) || [];

  const plans = plansData?.data?.map((plan: any) => ({
    id: plan.id.toString(),
    name: plan.name,
    price: parseFloat(plan.price || '0'),
    currency: plan.currency || 'USD',
  })) || [];

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5" />
            <span>{isEditing ? 'Edit Subscription' : 'Create New Subscription'}</span>
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? 'Update subscription details and settings.' 
              : 'Create a new subscription for a user.'
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* User Selection (only for new subscriptions) */}
            {!isEditing && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">User Information</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="user_id">Select User *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Select
                      value={watch('user_id')}
                      onValueChange={(value) => setValue('user_id', value)}
                    >
                      <SelectTrigger className="pl-10">
                        <SelectValue placeholder="Choose a user" />
                      </SelectTrigger>
                      <SelectContent>
                        {usersLoading ? (
                          <SelectItem value="" disabled>
                            Loading users...
                          </SelectItem>
                        ) : users.length === 0 ? (
                          <SelectItem value="" disabled>
                            No users available
                          </SelectItem>
                        ) : (
                          users.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{user.name}</span>
                                <span className="text-sm text-muted-foreground">{user.email}</span>
                              </div>
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  {errors.user_id && (
                    <p className="text-sm text-destructive">{errors.user_id.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Plan Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Plan Information</h3>
              
              <div className="space-y-2">
                <Label htmlFor="plan_id">Select Plan *</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Select
                    value={watch('plan_id')}
                    onValueChange={(value) => setValue('plan_id', value)}
                  >
                    <SelectTrigger className="pl-10">
                      <SelectValue placeholder="Choose a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {plansLoading ? (
                        <SelectItem value="" disabled>
                          Loading plans...
                        </SelectItem>
                      ) : plans.length === 0 ? (
                        <SelectItem value="" disabled>
                          No plans available
                        </SelectItem>
                      ) : (
                        plans.map((plan) => (
                          <SelectItem key={plan.id} value={plan.id}>
                            <div className="flex items-center justify-between w-full">
                              <div>
                                <div className="font-medium">{plan.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {plan.currency} {plan.price.toFixed(2)}
                                </div>
                              </div>
                            </div>
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>
                {errors.plan_id && (
                  <p className="text-sm text-destructive">{errors.plan_id.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Subscription Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Subscription Settings</h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="starts_at">Start Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="starts_at"
                    type="datetime-local"
                    className="pl-10"
                    {...register('starts_at')}
                  />
                </div>
                {errors.starts_at && (
                  <p className="text-sm text-destructive">{errors.starts_at.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="ends_at">End Date</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="ends_at"
                    type="datetime-local"
                    className="pl-10"
                    {...register('ends_at')}
                  />
                </div>
                {errors.ends_at && (
                  <p className="text-sm text-destructive">{errors.ends_at.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="stripe_id">Stripe ID (Optional)</Label>
                <Input
                  id="stripe_id"
                  placeholder="stripe_123"
                  {...register('stripe_id')}
                />
                {errors.stripe_id && (
                  <p className="text-sm text-destructive">{errors.stripe_id.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="stripe_customer_id">Stripe Customer ID (Optional)</Label>
                <Input
                  id="stripe_customer_id"
                  placeholder="cus_123"
                  {...register('stripe_customer_id')}
                />
                {errors.stripe_customer_id && (
                  <p className="text-sm text-destructive">{errors.stripe_customer_id.message}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="active"
                checked={watch('active')}
                onCheckedChange={(checked) => setValue('active', checked)}
              />
              <Label htmlFor="active">Active Subscription</Label>
            </div>
          </div>

          {/* Status and End Date (only for editing) */}
          {isEditing && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Subscription Status</h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={watch('status')}
                    onValueChange={(value) => setValue('status', value as any)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="paused">Paused</SelectItem>
                      <SelectItem value="expired">Expired</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.status && (
                    <p className="text-sm text-destructive">{errors.status.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="endDate"
                      type="date"
                      className="pl-10"
                      {...register('endDate')}
                    />
                  </div>
                  {errors.endDate && (
                    <p className="text-sm text-destructive">{errors.endDate.message}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : isEditing ? 'Update Subscription' : 'Create Subscription'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
