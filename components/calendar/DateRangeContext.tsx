'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface DateRangeContextType {
  startDate: Date | null;
  endDate: Date | null;
  setStartDate: (date: Date | null) => void;
  setEndDate: (date: Date | null) => void;
  selectDateRange: (startDate: Date | null, endDate: Date | null) => void;
  clearSelection: () => void;
  hoveredDate: Date | null;
  setHoveredDate: (date: Date | null) => void;
}

const DateRangeContext = createContext<DateRangeContextType | undefined>(undefined);

export function DateRangeProvider({ children }: { children: React.ReactNode }) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

  const selectDateRange = useCallback((newStartDate: Date | null, newEndDate: Date | null) => {
    setStartDate(newStartDate);
    setEndDate(newEndDate);
  }, []);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
  }, []);

  return (
    <DateRangeContext.Provider
      value={{
        startDate,
        endDate,
        setStartDate,
        setEndDate,
        selectDateRange,
        clearSelection,
        hoveredDate,
        setHoveredDate,
      }}
    >
      {children}
    </DateRangeContext.Provider>
  );
}

export function useDateRange() {
  const context = useContext(DateRangeContext);
  if (context === undefined) {
    throw new Error('useDateRange must be used within a DateRangeProvider');
  }
  return context;
}
