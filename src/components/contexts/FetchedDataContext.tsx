import React, { createContext, ReactNode } from "react";
import { useFetch } from '../hooks/useFetch';
import { useLocation } from '../hooks/useLocation';
import { useToday } from '../hooks/useToday';
import { FetchedData } from '../../types';

interface FetchedDataContextType {
  loaded: boolean;
  data: FetchedData | null;
  error?: Error | null;
}

export const FetchedDataContext = createContext<FetchedDataContextType | undefined>(undefined);

interface FetchedDataProviderProps {
  children: ReactNode;
}

export function FetchedDataProvider({ children }: FetchedDataProviderProps) {
  const location = useLocation();
  const today = useToday();
  // Wait for the location before fetching
  const url = location
    ? `https://api.aladhan.com/v1/timings/${today}?latitude=${location.latitude}&longitude=${location.longitude}`
    : null;
  const { loaded, data, error } = useFetch<FetchedData>(url);

  return (
    <FetchedDataContext.Provider value={{ loaded, data, error }}>
      {children}
    </FetchedDataContext.Provider>
  );
}
