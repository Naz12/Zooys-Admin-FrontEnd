'use client';

import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  className?: string;
  debounceMs?: number;
  showClearButton?: boolean;
  showSearchButton?: boolean;
  loading?: boolean;
  disabled?: boolean;
}

export function SearchInput({
  placeholder = 'Search...',
  value: controlledValue,
  onChange,
  onSearch,
  onClear,
  className,
  debounceMs = 300,
  showClearButton = true,
  showSearchButton = false,
  loading = false,
  disabled = false,
}: SearchInputProps) {
  const [internalValue, setInternalValue] = useState(controlledValue || '');
  const [debouncedValue, setDebouncedValue] = useState(controlledValue || '');

  // Update internal value when controlled value changes
  useEffect(() => {
    if (controlledValue !== undefined) {
      setInternalValue(controlledValue);
      setDebouncedValue(controlledValue);
    }
  }, [controlledValue]);

  // Debounce the value
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(internalValue);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [internalValue, debounceMs]);

  // Call onChange when debounced value changes
  useEffect(() => {
    if (debouncedValue !== controlledValue) {
      onChange?.(debouncedValue);
    }
  }, [debouncedValue, onChange, controlledValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
  };

  const handleClear = () => {
    setInternalValue('');
    setDebouncedValue('');
    onChange?.('');
    onClear?.();
  };

  const handleSearch = () => {
    onSearch?.(internalValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className={cn('relative flex items-center space-x-2', className)}>
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={placeholder}
          value={internalValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          disabled={disabled}
          className="pl-10 pr-10"
        />
        {showClearButton && internalValue && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>
      
      {showSearchButton && (
        <Button
          onClick={handleSearch}
          disabled={disabled || loading}
          size="sm"
        >
          {loading ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </Button>
      )}
    </div>
  );
}

// Advanced search input with filters
export interface AdvancedSearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  className?: string;
  debounceMs?: number;
  loading?: boolean;
  disabled?: boolean;
  filters?: {
    label: string;
    value: string;
    options: { value: string; label: string }[];
    onChange: (value: string) => void;
  }[];
  onFilterChange?: (filters: Record<string, string>) => void;
}

export function AdvancedSearchInput({
  placeholder = 'Search...',
  value: controlledValue,
  onChange,
  onSearch,
  onClear,
  className,
  debounceMs = 300,
  loading = false,
  disabled = false,
  filters = [],
  onFilterChange,
}: AdvancedSearchInputProps) {
  const [internalValue, setInternalValue] = useState(controlledValue || '');
  const [debouncedValue, setDebouncedValue] = useState(controlledValue || '');
  const [showFilters, setShowFilters] = useState(false);
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  // Update internal value when controlled value changes
  useEffect(() => {
    if (controlledValue !== undefined) {
      setInternalValue(controlledValue);
      setDebouncedValue(controlledValue);
    }
  }, [controlledValue]);

  // Debounce the value
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(internalValue);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [internalValue, debounceMs]);

  // Call onChange when debounced value changes
  useEffect(() => {
    if (debouncedValue !== controlledValue) {
      onChange?.(debouncedValue);
    }
  }, [debouncedValue, onChange, controlledValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
  };

  const handleClear = () => {
    setInternalValue('');
    setDebouncedValue('');
    onChange?.('');
    onClear?.();
  };

  const handleSearch = () => {
    onSearch?.(internalValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleFilterChange = (filterKey: string, value: string) => {
    const newFilterValues = { ...filterValues, [filterKey]: value };
    setFilterValues(newFilterValues);
    onFilterChange?.(newFilterValues);
  };

  const activeFiltersCount = Object.values(filterValues).filter(Boolean).length;

  return (
    <div className={cn('space-y-2', className)}>
      <div className="relative flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={placeholder}
            value={internalValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            disabled={disabled}
            className="pl-10 pr-10"
          />
          {internalValue && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>
        
        {filters.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'relative',
              activeFiltersCount > 0 && 'bg-primary/10 border-primary'
            )}
          >
            <Filter className="h-4 w-4" />
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </Button>
        )}
        
        <Button
          onClick={handleSearch}
          disabled={disabled || loading}
          size="sm"
        >
          {loading ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </Button>
      </div>
      
      {showFilters && filters.length > 0 && (
        <div className="flex items-center space-x-4 p-3 bg-muted rounded-lg">
          {filters.map((filter) => (
            <div key={filter.value} className="flex items-center space-x-2">
              <label className="text-sm font-medium">{filter.label}:</label>
              <select
                value={filterValues[filter.value] || ''}
                onChange={(e) => handleFilterChange(filter.value, e.target.value)}
                className="px-2 py-1 text-sm border rounded"
              >
                <option value="">All</option>
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}