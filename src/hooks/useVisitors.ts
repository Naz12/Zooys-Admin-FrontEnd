import { useQuery } from '@tanstack/react-query';
import { visitorsApi } from '@/lib/api';
import { 
  Visitor, 
  VisitorAnalytics,
  GeographicData,
  DemographicData,
  BehaviorData,
  TrafficSource,
  DeviceData,
  VisitorChartData,
  VisitorsResponse,
  VisitorFilters
} from '@/types/visitor';

// Query keys
export const visitorKeys = {
  all: ['visitors'] as const,
  lists: () => [...visitorKeys.all, 'list'] as const,
  list: (params: any) => [...visitorKeys.lists(), params] as const,
  analytics: () => [...visitorKeys.all, 'analytics'] as const,
  geographic: () => [...visitorKeys.all, 'geographic'] as const,
  demographic: () => [...visitorKeys.all, 'demographic'] as const,
  behavior: () => [...visitorKeys.all, 'behavior'] as const,
  sources: () => [...visitorKeys.all, 'sources'] as const,
  devices: () => [...visitorKeys.all, 'devices'] as const,
  export: (params: any) => [...visitorKeys.all, 'export', params] as const,
};

// Get visitors list
export const useVisitors = (params?: {
  page?: number;
  limit?: number;
  dateRange?: string;
}) => {
  return useQuery({
    queryKey: visitorKeys.list(params),
    queryFn: () => visitorsApi.getVisitors(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Get visitor analytics
export const useVisitorAnalytics = () => {
  return useQuery({
    queryKey: visitorKeys.analytics(),
    queryFn: () => visitorsApi.getVisitorAnalytics(),
    staleTime: 2 * 60 * 1000,
  });
};

// Get geographic data
export const useGeographicData = () => {
  return useQuery({
    queryKey: visitorKeys.geographic(),
    queryFn: () => visitorsApi.getGeographicData(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get demographic data
export const useDemographicData = () => {
  return useQuery({
    queryKey: visitorKeys.demographic(),
    queryFn: () => visitorsApi.getDemographicData(),
    staleTime: 5 * 60 * 1000,
  });
};

// Get behavior data
export const useBehaviorData = () => {
  return useQuery({
    queryKey: visitorKeys.behavior(),
    queryFn: () => visitorsApi.getBehaviorData(),
    staleTime: 2 * 60 * 1000,
  });
};

// Get traffic sources
export const useTrafficSources = () => {
  return useQuery({
    queryKey: visitorKeys.sources(),
    queryFn: () => visitorsApi.getTrafficSources(),
    staleTime: 5 * 60 * 1000,
  });
};

// Get device data
export const useDeviceData = () => {
  return useQuery({
    queryKey: visitorKeys.devices(),
    queryFn: () => visitorsApi.getDeviceData(),
    staleTime: 5 * 60 * 1000,
  });
};

// Export visitor data
export const useExportVisitorData = (params?: {
  format?: string;
  dateRange?: string;
}) => {
  return useQuery({
    queryKey: visitorKeys.export(params),
    queryFn: () => visitorsApi.exportVisitorData(params),
    enabled: false, // Only run when explicitly called
    staleTime: 0,
  });
};



