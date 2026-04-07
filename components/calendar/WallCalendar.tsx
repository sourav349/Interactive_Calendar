'use client';

import { useState, useEffect } from 'react';
import { addMonths, subMonths } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarHero } from './CalendarHero';
import { CalendarHeader } from './CalendarHeader';
import { CalendarGrid } from './CalendarGrid';
import { NotesPanel } from './NotesPanel';
import { DateRangeProvider } from './DateRangeContext';
import { getShortMonthLabel } from '@/lib/calendar-utils';

interface WallCalendarProps {
  heroImageUrl?: string;
  initialDate?: Date;
}

export function WallCalendar({ heroImageUrl, initialDate }: WallCalendarProps) {
  // Use a fixed date (or initialDate) for SSR to ensure hydration stability
  const [currentDate, setCurrentDate] = useState(() => initialDate || new Date(2026, 3, 7));
  const [[page, direction], setPage] = useState([0, 0]);

  // Update to the actual 'Today' only after mounting on the client
  useEffect(() => {
    if (!initialDate) {
      setCurrentDate(new Date());
    }
  }, [initialDate]);

  const handlePrevMonth = () => {
    setPage([page - 1, -1]);
    setCurrentDate((prev) => subMonths(prev, 1));
  };

  const handleNextMonth = () => {
    setPage([page + 1, 1]);
    setCurrentDate((prev) => addMonths(prev, 1));
  };

  const handleToday = () => {
    const today = new Date();
    const isForward = today > currentDate;
    setPage([page + (isForward ? 1 : -1), isForward ? 1 : -1]);
    setCurrentDate(today);
  };

  const monthFull = currentDate.toLocaleString('en-US', { month: 'long' });

  return (
    <DateRangeProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen bg-background p-4 md:p-8 relative overflow-hidden flex items-center justify-center font-sans"
      >
        {/* Decorative elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />

        <div className="mx-auto max-w-6xl w-full space-y-8 z-10">
          {/* Main Wall Calendar Container */}
          <div className="glass rounded-[2rem] overflow-hidden flex flex-col shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)]">
            
            {/* Hero Section */}
            <CalendarHero
              imageUrl={heroImageUrl}
              month={monthFull}
              year={currentDate.getFullYear()}
            />

            {/* Content Area */}
            <div className="grid gap-0 md:grid-cols-3 border-t border-white/5">
              {/* Calendar Section */}
              <div className="md:col-span-2 p-6 md:p-10 border-r border-white/5 relative bg-white/[0.02]">
                {/* Binding ring indicators (Wall calendar aesthetic) */}
                <div className="absolute top-0 left-0 right-0 flex justify-center gap-12 -translate-y-1/2 px-12">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="w-4 h-8 bg-gradient-to-b from-border/50 to-background rounded-full border border-white/10 hidden md:block" />
                  ))}
                </div>

                <div className="space-y-8">
                  {/* Header with Navigation */}
                  <CalendarHeader
                    currentDate={currentDate}
                    onPrevMonth={handlePrevMonth}
                    onNextMonth={handleNextMonth}
                    onToday={handleToday}
                  />

                  {/* Calendar Grid with Animation Presence */}
                  <div className="relative overflow-hidden min-h-[400px]">
                    <AnimatePresence initial={false} mode="wait" custom={direction}>
                      <motion.div
                        key={currentDate.toISOString()}
                        custom={direction}
                        variants={{
                          enter: (direction: number) => ({
                            y: direction > 0 ? 300 : -300,
                            opacity: 0,
                            rotateX: direction > 0 ? 15 : -15,
                            scale: 0.95
                          }),
                          center: {
                            y: 0,
                            opacity: 1,
                            rotateX: 0,
                            scale: 1
                          },
                          exit: (direction: number) => ({
                            y: direction > 0 ? -300 : 300,
                            opacity: 0,
                            rotateX: direction > 0 ? -15 : 15,
                            scale: 0.95
                          })
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          y: { type: "spring", stiffness: 300, damping: 30 },
                          opacity: { duration: 0.2 },
                          rotateX: { duration: 0.4 },
                          scale: { duration: 0.4 }
                        }}
                        className="w-full"
                      >
                        <CalendarGrid currentDate={currentDate} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Notes Panel - Sidebar on Desktop */}
              <div className="bg-white/[0.01]">
                <NotesPanel currentDate={currentDate} />
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col md:flex-row items-center justify-between text-muted-foreground text-xs px-2"
          >
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Range Selection Active
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                In-Range
              </span>
            </div>
            <p className="mt-2 md:mt-0 opacity-50">
              Interactive Wall Calendar • Press dates to define range
            </p>
          </motion.div>
        </div>
      </motion.div>
    </DateRangeProvider>
  );
}
