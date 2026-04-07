'use client';

import { getCalendarDays, groupDaysIntoWeeks, getWeekdayHeaders } from '@/lib/calendar-utils';
import { DayCell } from './DayCell';
import { motion } from 'framer-motion';

interface CalendarGridProps {
  currentDate: Date;
}

export function CalendarGrid({ currentDate }: CalendarGridProps) {
  const calendarDays = getCalendarDays(currentDate);
  const weeks = groupDaysIntoWeeks(calendarDays);
  const weekdayHeaders = getWeekdayHeaders();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const weekVariants = {
    hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        ease: "easeOut"
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 md:gap-3 mb-6">
        {weekdayHeaders.map((day) => (
          <div
            key={day}
            className="text-center text-[10px] md:text-xs font-black text-muted-foreground uppercase tracking-[0.2em] py-2 border-b border-white/5"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="space-y-1 md:space-y-3">
        {weeks.map((week, weekIndex) => (
          <motion.div
            key={weekIndex}
            variants={weekVariants}
            className="grid grid-cols-7 gap-1 md:gap-3"
          >
            {week.days.map((day) => (
              <DayCell key={day.date.toString()} day={day} />
            ))}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
