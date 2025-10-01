'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  text?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({
  size = 'md',
  className,
  text,
  fullScreen = false,
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-12 w-12',
  };

  const spinner = (
    <div className={cn('flex items-center justify-center', className)}>
      <div className="flex flex-col items-center space-y-2">
        <div
          className={cn(
            'animate-spin rounded-full border-2 border-current border-t-transparent',
            sizeClasses[size]
          )}
        />
        {text && (
          <p className="text-sm text-muted-foreground">{text}</p>
        )}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return spinner;
}

// Skeleton loader for content
export interface SkeletonProps {
  className?: string;
  lines?: number;
  width?: string;
  height?: string;
}

export function Skeleton({
  className,
  lines = 1,
  width = '100%',
  height = '1rem',
}: SkeletonProps) {
  if (lines === 1) {
    return (
      <div
        className={cn(
          'animate-pulse bg-muted rounded',
          className
        )}
        style={{ width, height }}
      />
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse bg-muted rounded"
          style={{
            width: index === lines - 1 ? '75%' : width,
            height,
          }}
        />
      ))}
    </div>
  );
}

// Table skeleton
export interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export function TableSkeleton({
  rows = 5,
  columns = 4,
  className,
}: TableSkeletonProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {/* Header */}
      <div className="flex space-x-4">
        {Array.from({ length: columns }).map((_, index) => (
          <Skeleton key={index} width="120px" height="1.5rem" />
        ))}
      </div>
      
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex space-x-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={colIndex} width="100px" height="1rem" />
          ))}
        </div>
      ))}
    </div>
  );
}

// Card skeleton
export interface CardSkeletonProps {
  className?: string;
  showImage?: boolean;
  showActions?: boolean;
}

export function CardSkeleton({
  className,
  showImage = false,
  showActions = false,
}: CardSkeletonProps) {
  return (
    <div className={cn('p-6 border rounded-lg space-y-4', className)}>
      {showImage && (
        <Skeleton width="100%" height="200px" />
      )}
      
      <div className="space-y-2">
        <Skeleton width="60%" height="1.5rem" />
        <Skeleton width="40%" height="1rem" />
        <Skeleton width="80%" height="1rem" />
      </div>
      
      {showActions && (
        <div className="flex space-x-2">
          <Skeleton width="80px" height="2rem" />
          <Skeleton width="80px" height="2rem" />
        </div>
      )}
    </div>
  );
}

// Chart skeleton
export interface ChartSkeletonProps {
  className?: string;
  height?: string;
}

export function ChartSkeleton({
  className,
  height = '300px',
}: ChartSkeletonProps) {
  return (
    <div className={cn('p-6 border rounded-lg', className)}>
      <div className="space-y-4">
        <Skeleton width="200px" height="1.5rem" />
        <Skeleton width="100%" height={height} />
      </div>
    </div>
  );
}

// List skeleton
export interface ListSkeletonProps {
  items?: number;
  className?: string;
  showAvatar?: boolean;
}

export function ListSkeleton({
  items = 5,
  className,
  showAvatar = false,
}: ListSkeletonProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {Array.from({ length: items }).map((_, index) => (
        <div key={index} className="flex items-center space-x-4">
          {showAvatar && (
            <Skeleton width="40px" height="40px" className="rounded-full" />
          )}
          <div className="flex-1 space-y-2">
            <Skeleton width="60%" height="1rem" />
            <Skeleton width="40%" height="0.8rem" />
          </div>
        </div>
      ))}
    </div>
  );
}



