import { z } from 'zod';

// Authentication schemas
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
});


// User schemas
export const createUserSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/\d/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
  status: z
    .enum(['active', 'inactive', 'pending'])
    .optional()
    .default('active'),
});

export const updateUserSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .optional(),
  email: z
    .string()
    .email('Please enter a valid email address')
    .optional(),
  status: z
    .enum(['active', 'inactive', 'suspended'])
    .optional(),
  profile: z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    timezone: z.string().optional(),
  }).optional(),
});

// Plan schemas
export const planFeatureSchema = z.object({
  name: z
    .string()
    .min(1, 'Feature name is required'),
  description: z
    .string()
    .min(1, 'Feature description is required'),
  included: z.boolean(),
  limit: z.number().positive().optional(),
  unit: z.string().optional(),
});

export const planLimitsSchema = z.object({
  maxUsers: z.number().positive().optional(),
  maxStorage: z.number().positive().optional(),
  maxApiCalls: z.number().positive().optional(),
  maxProjects: z.number().positive().optional(),
  maxTeamMembers: z.number().positive().optional(),
  customDomain: z.boolean().optional(),
  prioritySupport: z.boolean().optional(),
  whiteLabel: z.boolean().optional(),
});

export const createPlanSchema = z.object({
  name: z
    .string()
    .min(1, 'Plan name is required')
    .min(2, 'Plan name must be at least 2 characters'),
  price: z
    .number()
    .min(0, 'Price must be a positive number'),
  currency: z
    .string()
    .min(1, 'Currency is required')
    .length(3, 'Currency must be a 3-letter code'),
  limit: z
    .number()
    .min(1, 'Limit must be at least 1'),
  is_active: z
    .boolean()
    .optional()
    .default(true),
});

export const updatePlanSchema = z.object({
  name: z
    .string()
    .min(2, 'Plan name must be at least 2 characters')
    .optional(),
  description: z
    .string()
    .min(10, 'Plan description must be at least 10 characters')
    .optional(),
  price: z
    .number()
    .min(0, 'Price must be a positive number')
    .optional(),
  currency: z
    .string()
    .length(3, 'Currency must be a 3-letter code')
    .optional(),
  billingCycle: z
    .enum(['monthly', 'yearly', 'lifetime'])
    .optional(),
  status: z
    .enum(['active', 'inactive', 'draft'])
    .optional(),
  features: z
    .array(planFeatureSchema)
    .optional(),
  limits: planLimitsSchema.optional(),
});

// Subscription schemas
export const createSubscriptionSchema = z.object({
  user_id: z
    .string()
    .min(1, 'User ID is required'),
  plan_id: z
    .string()
    .min(1, 'Plan ID is required'),
  active: z
    .boolean()
    .optional()
    .default(true),
  starts_at: z
    .string()
    .optional(),
  ends_at: z
    .string()
    .optional(),
  stripe_id: z
    .string()
    .optional(),
  stripe_customer_id: z
    .string()
    .optional(),
});

export const updateSubscriptionSchema = z.object({
  planId: z
    .string()
    .min(1, 'Plan ID is required')
    .optional(),
  status: z
    .enum(['active', 'cancelled', 'paused'])
    .optional(),
  autoRenew: z
    .boolean()
    .optional(),
  endDate: z
    .string()
    .optional(),
});

// Tool schemas
export const toolPricingSchema = z.object({
  type: z
    .enum(['free', 'paid', 'freemium']),
  price: z
    .number()
    .min(0)
    .optional(),
  currency: z
    .string()
    .length(3)
    .optional(),
  billingCycle: z
    .enum(['monthly', 'yearly', 'per_use'])
    .optional(),
  freeLimit: z
    .number()
    .min(0)
    .optional(),
  paidLimit: z
    .number()
    .min(0)
    .optional(),
});

export const toolFeatureSchema = z.object({
  name: z
    .string()
    .min(1, 'Feature name is required'),
  description: z
    .string()
    .min(1, 'Feature description is required'),
  type: z
    .enum(['core', 'premium', 'addon']),
  available: z.boolean(),
});

export const createToolSchema = z.object({
  name: z
    .string()
    .min(1, 'Tool name is required')
    .min(2, 'Tool name must be at least 2 characters'),
  description: z
    .string()
    .min(1, 'Tool description is required')
    .min(10, 'Tool description must be at least 10 characters'),
  category: z
    .string()
    .min(1, 'Category is required'),
  version: z
    .string()
    .min(1, 'Version is required'),
  icon: z
    .string()
    .optional(),
  url: z
    .string()
    .url('Please enter a valid URL')
    .optional(),
  documentation: z
    .string()
    .url('Please enter a valid URL')
    .optional(),
  pricing: toolPricingSchema,
  features: z
    .array(toolFeatureSchema)
    .min(1, 'At least one feature is required'),
});

export const updateToolSchema = z.object({
  name: z
    .string()
    .min(2, 'Tool name must be at least 2 characters')
    .optional(),
  description: z
    .string()
    .min(10, 'Tool description must be at least 10 characters')
    .optional(),
  category: z
    .string()
    .min(1, 'Category is required')
    .optional(),
  status: z
    .enum(['active', 'inactive', 'maintenance'])
    .optional(),
  version: z
    .string()
    .min(1, 'Version is required')
    .optional(),
  icon: z
    .string()
    .optional(),
  url: z
    .string()
    .url('Please enter a valid URL')
    .optional(),
  documentation: z
    .string()
    .url('Please enter a valid URL')
    .optional(),
  pricing: toolPricingSchema.optional(),
  features: z
    .array(toolFeatureSchema)
    .optional(),
});

// Filter schemas
export const dateRangeSchema = z.object({
  start: z
    .string()
    .min(1, 'Start date is required'),
  end: z
    .string()
    .min(1, 'End date is required'),
}).refine((data) => new Date(data.start) <= new Date(data.end), {
  message: "Start date must be before or equal to end date",
  path: ["end"],
});

export const paginationSchema = z.object({
  page: z
    .number()
    .min(1, 'Page must be at least 1')
    .default(1),
  limit: z
    .number()
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit cannot exceed 100')
    .default(10),
});

export const searchSchema = z.object({
  search: z
    .string()
    .optional(),
  sortBy: z
    .string()
    .optional(),
  sortOrder: z
    .enum(['asc', 'desc'])
    .optional()
    .default('desc'),
});

// Export schemas
export const exportSchema = z.object({
  format: z
    .enum(['csv', 'xlsx', 'pdf'])
    .default('csv'),
  dateRange: dateRangeSchema.optional(),
  filters: z
    .record(z.any())
    .optional(),
});

// System schemas
export const maintenanceSchema = z.object({
  enabled: z.boolean(),
  message: z
    .string()
    .optional(),
  estimatedDuration: z
    .string()
    .optional(),
});

// Profile schemas
export const updateProfileSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  bio: z
    .string()
    .max(500, 'Bio must be less than 500 characters')
    .optional(),
  location: z
    .string()
    .max(100, 'Location must be less than 100 characters')
    .optional(),
  phone: z
    .string()
    .max(20, 'Phone number must be less than 20 characters')
    .optional(),
  website: z
    .string()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal('')),
});

// Password change schema (matches API requirements)
export const changePasswordSchema = z.object({
  current_password: z
    .string()
    .min(1, 'Current password is required'),
  new_password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  new_password_confirmation: z
    .string()
    .min(1, 'Password confirmation is required'),
}).refine((data) => data.new_password === data.new_password_confirmation, {
  message: "Passwords don't match",
  path: ["new_password_confirmation"],
});

// Type exports
export type LoginFormData = z.infer<typeof loginSchema>;
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
export type CreateUserFormData = z.infer<typeof createUserSchema>;
export type UpdateUserFormData = z.infer<typeof updateUserSchema>;
export type CreatePlanFormData = z.infer<typeof createPlanSchema>;
export type UpdatePlanFormData = z.infer<typeof updatePlanSchema>;
export type CreateSubscriptionFormData = z.infer<typeof createSubscriptionSchema>;
export type UpdateSubscriptionFormData = z.infer<typeof updateSubscriptionSchema>;
export type CreateToolFormData = z.infer<typeof createToolSchema>;
export type UpdateToolFormData = z.infer<typeof updateToolSchema>;
export type DateRangeFormData = z.infer<typeof dateRangeSchema>;
export type PaginationFormData = z.infer<typeof paginationSchema>;
export type SearchFormData = z.infer<typeof searchSchema>;
export type ExportFormData = z.infer<typeof exportSchema>;
export type MaintenanceFormData = z.infer<typeof maintenanceSchema>;
export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;
