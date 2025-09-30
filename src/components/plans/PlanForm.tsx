'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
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
  DollarSign, 
  CreditCard
} from 'lucide-react';
import { CreatePlanFormData, UpdatePlanFormData, createPlanSchema, updatePlanSchema } from '@/lib/validations';
import { useCreatePlan, useUpdatePlan } from '@/hooks/usePlans';
import { cn } from '@/lib/utils';

export interface PlanFormProps {
  plan?: any; // Plan type for editing
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function PlanForm({ plan, open, onOpenChange, onSuccess }: PlanFormProps) {
  const isEditing = !!plan;
  const createPlan = useCreatePlan();
  const updatePlan = useUpdatePlan();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<CreatePlanFormData | UpdatePlanFormData>({
    resolver: zodResolver(isEditing ? updatePlanSchema : createPlanSchema),
    defaultValues: isEditing ? {
      name: plan.name,
      price: plan.price,
      currency: plan.currency,
      limit: plan.limit || 100,
      is_active: plan.is_active !== undefined ? plan.is_active : true,
    } : {
      name: '',
      price: 0,
      currency: 'USD',
      limit: 100,
      is_active: true,
    },
  });

  // Removed useFieldArray since we're not using features anymore

  const onSubmit = async (data: CreatePlanFormData | UpdatePlanFormData) => {
    try {
      if (isEditing) {
        await updatePlan.mutateAsync({ id: plan.id, data: data as UpdatePlanFormData });
      } else {
        // For creating plans, send the data in the format the API expects
        const createData = {
          name: data.name,
          price: data.price,
          currency: data.currency,
          limit: (data as CreatePlanFormData).limit,
          is_active: (data as CreatePlanFormData).is_active,
        };
        await createPlan.mutateAsync(createData);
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

  // Removed addFeature function since we're not using features anymore

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5" />
            <span>{isEditing ? 'Edit Plan' : 'Create New Plan'}</span>
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? 'Update plan information, pricing, and features.' 
              : 'Create a new subscription plan with pricing and features.'
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Plan Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="name">Plan Name *</Label>
              <Input
                id="name"
                placeholder="Premium Plan"
                {...register('name')}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price">Price *</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    placeholder="29.99"
                    className="pl-10"
                    {...register('price', { valueAsNumber: true })}
                  />
                </div>
                {errors.price && (
                  <p className="text-sm text-destructive">{errors.price.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select
                  value={watch('currency')}
                  onValueChange={(value) => setValue('currency', value as any)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                    <SelectItem value="CAD">CAD</SelectItem>
                  </SelectContent>
                </Select>
                {errors.currency && (
                  <p className="text-sm text-destructive">{errors.currency.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="limit">Usage Limit *</Label>
              <Input
                id="limit"
                type="number"
                placeholder="1000"
                {...register('limit', { valueAsNumber: true })}
              />
              {errors.limit && (
                <p className="text-sm text-destructive">{errors.limit.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Maximum number of requests/usage allowed per billing period
              </p>
            </div>

            {!isEditing && (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_active"
                  checked={watch('is_active')}
                  onCheckedChange={(checked) => setValue('is_active', !!checked)}
                />
                <Label htmlFor="is_active">Active Plan</Label>
                <p className="text-xs text-muted-foreground">
                  Active plans are available for users to subscribe to
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : isEditing ? 'Update Plan' : 'Create Plan'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
