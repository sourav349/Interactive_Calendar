'use client';

import { CalendarDay } from '@/lib/calendar-utils';
import { isDateInRange, isRangeEnd } from '@/lib/calendar-utils';
import { isSameDay } from 'date-fns';
import { useDateRange } from './DateRangeContext';
import { motion, AnimatePresence } from 'framer-motion';

interface DayCellProps {
  day: CalendarDay;
}

export function DayCell({ day }: DayCellProps) {
  const { startDate, endDate, hoveredDate, setHoveredDate, selectDateRange } = useDateRange();

  const isSelected = startDate && endDate && isDateInRange(day.date, startDate, endDate);
  const isStart = startDate && isSameDay(day.date, startDate);
  const isEnd = endDate && isSameDay(day.date, endDate);
  const isRangeEdge = isStart || isEnd;

  // Selection logic for hover preview
  const isHoveredRange = startDate && !endDate && hoveredDate && 
                        day.date >= (startDate < hoveredDate ? startDate : hoveredDate) && 
                        day.date <= (startDate < hoveredDate ? hoveredDate : startDate);

  const handleClick = () => {
    if (!day.isCurrentMonth) return;

    if (!startDate) {
      selectDateRange(day.date, null);
    } else if (!endDate) {
      if (day.date >= startDate) {
        selectDateRange(startDate, day.date);
      } else {
        selectDateRange(day.date, startDate);
      }
    } else {
      selectDateRange(day.date, null);
    }
  };

  const handleHover = () => {
    if (!day.isCurrentMonth) return;
    setHoveredDate(day.date);
  };

  const handleHoverEnd = () => {
    setHoveredDate(null);
  };

  return (
    <motion.button
      onClick={handleClick}
      onMouseEnter={handleHover}
      onMouseLeave={handleHoverEnd}
      whileHover={day.isCurrentMonth ? { y: -4, scale: 1.05 } : {}}
      whileTap={day.isCurrentMonth ? { scale: 0.95 } : {}}
      className={`
        relative h-14 w-full rounded-2xl text-sm font-bold transition-all duration-300
        flex items-center justify-center isolate
        ${day.isCurrentMonth
          ? 'cursor-pointer'
          : 'cursor-default text-white/20'
        }
        ${isRangeEdge
          ? 'bg-primary text-white shadow-[0_0_20px_rgba(var(--primary),0.3)] z-20'
          : isSelected
            ? 'bg-primary/10 text-primary z-10'
            : isHoveredRange
              ? 'bg-primary/5 text-primary/70 z-10'
              : day.isToday
                ? 'border-2 border-primary/40 text-primary'
                : day.isCurrentMonth 
                  ? 'hover:bg-white/[0.05] text-white/80' 
                  : ''
        }
      `}
      disabled={!day.isCurrentMonth}
    >
      {/* Background connecting bar for range */}
      {isSelected && !isRangeEdge && (
        <div className="absolute inset-y-2 inset-x-0 bg-primary/10" />
      )}
      
      {/* Start/End rounded connectors */}
      {isStart && endDate && (
        <div className="absolute inset-y-2 right-0 left-1/2 bg-primary/10 -z-10" />
      )}
      {isEnd && startDate && (
        <div className="absolute inset-y-2 left-0 right-1/2 bg-primary/10 -z-10" />
      )}

      {/* Hover Glow Effect */}
      {day.isCurrentMonth && !isRangeEdge && !isSelected && (
        <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
      )}

      <span className="relative z-20">{day.dayOfMonth}</span>

      {/* Holiday Indicator */}
      {day.isHoliday && (
        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent animate-pulse" title={day.holidayName} />
      )}

      {/* Today Indicator Dot */}
      {day.isToday && !isRangeEdge && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
      )}
    </motion.button>
  );
}
