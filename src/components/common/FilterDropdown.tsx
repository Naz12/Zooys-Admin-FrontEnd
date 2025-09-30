'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Filter, 
  X, 
  Check, 
  ChevronDown,
  Search,
  Calendar,
  Clock,
  User,
  Tag
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

export interface FilterDropdownProps {
  label?: string;
  placeholder?: string;
  options: FilterOption[];
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  multiple?: boolean;
  searchable?: boolean;
  className?: string;
  disabled?: boolean;
  clearable?: boolean;
  icon?: React.ReactNode;
}

export function FilterDropdown({
  label = 'Filter',
  placeholder = 'Select options...',
  options,
  value,
  onChange,
  multiple = false,
  searchable = false,
  className,
  disabled = false,
  clearable = true,
  icon,
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (optionValue: string) => {
    if (multiple) {
      const currentValues = Array.isArray(value) ? value : [];
      const newValues = currentValues.includes(optionValue)
        ? currentValues.filter((v) => v !== optionValue)
        : [...currentValues, optionValue];
      onChange?.(newValues);
    } else {
      onChange?.(optionValue);
      setOpen(false);
    }
  };

  const handleClear = () => {
    onChange?.(multiple ? [] : '');
  };

  const getDisplayValue = () => {
    if (multiple && Array.isArray(value)) {
      if (value.length === 0) return placeholder;
      if (value.length === 1) {
        const option = options.find((opt) => opt.value === value[0]);
        return option?.label || value[0];
      }
      return `${value.length} selected`;
    }
    
    if (!multiple && value) {
      const option = options.find((opt) => opt.value === value);
      return option?.label || value;
    }
    
    return placeholder;
  };

  const hasValue = multiple ? Array.isArray(value) && value.length > 0 : !!value;

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'justify-between',
            hasValue && 'bg-primary/10 border-primary',
            className
          )}
          disabled={disabled}
        >
          <div className="flex items-center space-x-2">
            {icon || <Filter className="h-4 w-4" />}
            <span>{getDisplayValue()}</span>
          </div>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>{label}</span>
          {clearable && hasValue && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              className="h-6 w-6 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </DropdownMenuLabel>
        
        {searchable && (
          <>
            <DropdownMenuSeparator />
            <div className="p-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 h-8"
                />
              </div>
            </div>
          </>
        )}
        
        <DropdownMenuSeparator />
        
        <div className="max-h-60 overflow-y-auto">
          {filteredOptions.map((option) => {
            const isSelected = multiple
              ? Array.isArray(value) && value.includes(option.value)
              : value === option.value;

            return (
              <DropdownMenuItem
                key={option.value}
                onClick={() => handleSelect(option.value)}
                disabled={option.disabled}
                className="flex items-center space-x-2"
              >
                {multiple && (
                  <Checkbox
                    checked={isSelected}
                    onChange={() => handleSelect(option.value)}
                  />
                )}
                <span className="flex-1">{option.label}</span>
                {option.count !== undefined && (
                  <span className="text-xs text-muted-foreground">
                    ({option.count})
                  </span>
                )}
                {!multiple && isSelected && (
                  <Check className="h-4 w-4" />
                )}
              </DropdownMenuItem>
            );
          })}
        </div>
        
        {filteredOptions.length === 0 && (
          <div className="p-2 text-sm text-muted-foreground text-center">
            No options found
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Date range filter
export interface DateRangeFilterProps {
  label?: string;
  value?: { from: Date | null; to: Date | null };
  onChange?: (value: { from: Date | null; to: Date | null }) => void;
  className?: string;
  disabled?: boolean;
}

export function DateRangeFilter({
  label = 'Date Range',
  value,
  onChange,
  className,
  disabled = false,
}: DateRangeFilterProps) {
  const [open, setOpen] = useState(false);

  const handleFromChange = (date: string) => {
    const fromDate = date ? new Date(date) : null;
    onChange?.({ from: fromDate, to: value?.to || null });
  };

  const handleToChange = (date: string) => {
    const toDate = date ? new Date(date) : null;
    onChange?.({ from: value?.from || null, to: toDate });
  };

  const handleClear = () => {
    onChange?.({ from: null, to: null });
  };

  const getDisplayValue = () => {
    if (!value?.from && !value?.to) return 'Select date range';
    if (value.from && value.to) {
      return `${value.from.toLocaleDateString()} - ${value.to.toLocaleDateString()}`;
    }
    if (value.from) return `From ${value.from.toLocaleDateString()}`;
    if (value.to) return `Until ${value.to.toLocaleDateString()}`;
    return 'Select date range';
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'justify-between',
            (value?.from || value?.to) && 'bg-primary/10 border-primary',
            className
          )}
          disabled={disabled}
        >
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>{getDisplayValue()}</span>
          </div>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>{label}</Label>
            {(value?.from || value?.to) && (
              <Button variant="ghost" size="sm" onClick={handleClear}>
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from-date">From</Label>
              <Input
                id="from-date"
                type="date"
                value={value?.from ? value.from.toISOString().split('T')[0] : ''}
                onChange={(e) => handleFromChange(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="to-date">To</Label>
              <Input
                id="to-date"
                type="date"
                value={value?.to ? value.to.toISOString().split('T')[0] : ''}
                onChange={(e) => handleToChange(e.target.value)}
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

// Status filter with predefined options
export interface StatusFilterProps {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
  options?: FilterOption[];
}

export function StatusFilter({
  label = 'Status',
  value,
  onChange,
  className,
  disabled = false,
  options = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'pending', label: 'Pending' },
    { value: 'suspended', label: 'Suspended' },
  ],
}: StatusFilterProps) {
  return (
    <FilterDropdown
      label={label}
      placeholder="All statuses"
      options={options}
      value={value}
      onChange={onChange}
      className={className}
      disabled={disabled}
      icon={<Tag className="h-4 w-4" />}
    />
  );
}