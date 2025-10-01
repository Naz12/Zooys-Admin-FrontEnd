'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Trash2, 
  Wrench, 
  Settings,
  CheckCircle,
  XCircle,
  DollarSign,
  Link,
  FileText
} from 'lucide-react';
import { CreateToolFormData, UpdateToolFormData, createToolSchema, updateToolSchema } from '@/lib/validations';
import { useCreateTool, useUpdateTool } from '@/hooks/useTools';
import { cn } from '@/lib/utils';

export interface ToolFormProps {
  tool?: any; // Tool type for editing
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function ToolForm({ tool, open, onOpenChange, onSuccess }: ToolFormProps) {
  const isEditing = !!tool;
  const createTool = useCreateTool();
  const updateTool = useUpdateTool();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
    control,
  } = useForm<CreateToolFormData | UpdateToolFormData>({
    resolver: zodResolver(isEditing ? updateToolSchema : createToolSchema),
    defaultValues: isEditing ? {
      name: tool.name,
      description: tool.description,
      category: tool.category,
      status: tool.status,
      version: tool.version,
      icon: tool.icon,
      url: tool.url,
      documentation: tool.documentation,
      pricing: tool.pricing,
      features: tool.features || [],
    } : {
      name: '',
      description: '',
      category: '',
      version: '1.0.0',
      features: [],
      pricing: {
        type: 'free',
      },
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'features',
  });

  const onSubmit = async (data: CreateToolFormData | UpdateToolFormData) => {
    try {
      if (isEditing) {
        await updateTool.mutateAsync({ id: tool.id, data: data as UpdateToolFormData });
      } else {
        await createTool.mutateAsync(data as CreateToolFormData);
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

  const addFeature = () => {
    append({
      name: '',
      description: '',
      type: 'core',
      available: true,
    });
  };

  const pricingType = watch('pricing.type');

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Wrench className="h-5 w-5" />
            <span>{isEditing ? 'Edit Tool' : 'Create New Tool'}</span>
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? 'Update tool information, features, and configuration.' 
              : 'Create a new tool with features and pricing.'
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Basic Information</h3>
              
              <div className="space-y-2">
                <Label htmlFor="name">Tool Name *</Label>
                <Input
                  id="name"
                  placeholder="AI Text Generator"
                  {...register('name')}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what this tool does..."
                  rows={3}
                  {...register('description')}
                />
                {errors.description && (
                  <p className="text-sm text-destructive">{errors.description.message}</p>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={watch('category')}
                    onValueChange={(value) => setValue('category', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ai">AI Tools</SelectItem>
                      <SelectItem value="media">Media Tools</SelectItem>
                      <SelectItem value="analytics">Analytics</SelectItem>
                      <SelectItem value="productivity">Productivity</SelectItem>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="text-sm text-destructive">{errors.category.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="version">Version</Label>
                  <Input
                    id="version"
                    placeholder="1.0.0"
                    {...register('version')}
                  />
                  {errors.version && (
                    <p className="text-sm text-destructive">{errors.version.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="icon">Icon URL</Label>
                <div className="relative">
                  <Wrench className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="icon"
                    placeholder="https://example.com/icon.png"
                    className="pl-10"
                    {...register('icon')}
                  />
                </div>
                {errors.icon && (
                  <p className="text-sm text-destructive">{errors.icon.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="url">Tool URL</Label>
                <div className="relative">
                  <Link className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="url"
                    placeholder="https://example.com/tool"
                    className="pl-10"
                    {...register('url')}
                  />
                </div>
                {errors.url && (
                  <p className="text-sm text-destructive">{errors.url.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="documentation">Documentation URL</Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="documentation"
                    placeholder="https://docs.example.com"
                    className="pl-10"
                    {...register('documentation')}
                  />
                </div>
                {errors.documentation && (
                  <p className="text-sm text-destructive">{errors.documentation.message}</p>
                )}
              </div>

              {isEditing && (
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
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.status && (
                    <p className="text-sm text-destructive">{errors.status.message}</p>
                  )}
                </div>
              )}
            </div>

            {/* Pricing */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Pricing</h3>
              
              <div className="space-y-2">
                <Label htmlFor="pricing.type">Pricing Type</Label>
                <Select
                  value={watch('pricing.type')}
                  onValueChange={(value) => setValue('pricing.type', value as any)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select pricing type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="freemium">Freemium</SelectItem>
                  </SelectContent>
                </Select>
                {errors.pricing?.type && (
                  <p className="text-sm text-destructive">{errors.pricing.type.message}</p>
                )}
              </div>

              {pricingType === 'paid' && (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="pricing.price">Price</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="pricing.price"
                        type="number"
                        step="0.01"
                        placeholder="9.99"
                        className="pl-10"
                        {...register('pricing.price', { valueAsNumber: true })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pricing.currency">Currency</Label>
                    <Select
                      value={watch('pricing.currency')}
                      onValueChange={(value) => setValue('pricing.currency', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {pricingType === 'freemium' && (
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="pricing.freeLimit">Free Limit</Label>
                      <Input
                        id="pricing.freeLimit"
                        type="number"
                        placeholder="100"
                        {...register('pricing.freeLimit', { valueAsNumber: true })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pricing.paidLimit">Paid Limit</Label>
                      <Input
                        id="pricing.paidLimit"
                        type="number"
                        placeholder="1000"
                        {...register('pricing.paidLimit', { valueAsNumber: true })}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="pricing.price">Price</Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="pricing.price"
                          type="number"
                          step="0.01"
                          placeholder="9.99"
                          className="pl-10"
                          {...register('pricing.price', { valueAsNumber: true })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pricing.billingCycle">Billing Cycle</Label>
                      <Select
                        value={watch('pricing.billingCycle')}
                        onValueChange={(value) => setValue('pricing.billingCycle', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select billing cycle" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="yearly">Yearly</SelectItem>
                          <SelectItem value="per_use">Per Use</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Features</h3>
              <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                <Plus className="h-4 w-4 mr-1" />
                Add Feature
              </Button>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto">
              {fields.map((field, index) => (
                <Card key={field.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">Feature {index + 1}</CardTitle>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => remove(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor={`features.${index}.name`}>Feature Name</Label>
                        <Input
                          placeholder="Advanced Analytics"
                          {...register(`features.${index}.name`)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`features.${index}.type`}>Type</Label>
                        <Select
                          value={watch(`features.${index}.type`)}
                          onValueChange={(value) => setValue(`features.${index}.type`, value as any)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="core">Core</SelectItem>
                            <SelectItem value="premium">Premium</SelectItem>
                            <SelectItem value="addon">Add-on</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor={`features.${index}.description`}>Description</Label>
                      <Textarea
                        placeholder="Detailed description of this feature..."
                        rows={2}
                        {...register(`features.${index}.description`)}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`features.${index}.available`}
                        {...register(`features.${index}.available`)}
                      />
                      <Label htmlFor={`features.${index}.available`}>Available</Label>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {fields.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Settings className="h-8 w-8 mx-auto mb-2" />
                <p>No features added yet</p>
                <p className="text-sm">Click "Add Feature" to get started</p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : isEditing ? 'Update Tool' : 'Create Tool'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}



