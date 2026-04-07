'use client';

import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { getMonthYearLabel } from '@/lib/calendar-utils';

interface CalendarHeaderProps {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

export function CalendarHeader({
  currentDate,
  onPrevMonth,
  onNextMonth,
  onToday,
}: CalendarHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-2">
      <div className="flex items-center gap-4">
        <h2 className="text-3xl font-black tracking-tighter text-gradient uppercase">
          {getMonthYearLabel(currentDate)}
        </h2>
      </div>

      <div className="flex items-center gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/5">
        <div className="flex items-center gap-1 bg-background/50 rounded-xl p-1">
          <button
            onClick={onPrevMonth}
            className="p-2 glass-interactive rounded-lg hover:text-primary transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <div className="w-px h-4 bg-white/10 mx-1" />
          
          <button
            onClick={onNextMonth}
            className="p-2 glass-interactive rounded-lg hover:text-primary transition-colors"
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <button
          onClick={onToday}
          className="flex items-center gap-2 px-4 py-2 glass-interactive rounded-xl text-sm font-semibold hover:text-primary border border-white/10 bg-primary/5"
        >
          <CalendarIcon className="h-4 w-4" />
          <span>Today</span>
        </button>
      </div>
    </div>
  );
}
